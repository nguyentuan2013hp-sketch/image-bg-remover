interface Env {
  REMOVE_BG_API_KEY: string;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    // 只允许 POST 请求
    if (request.method !== 'POST') {
      return new Response('Method not allowed', { 
        status: 405,
        headers: { 'Allow': 'POST' }
      });
    }

    // 验证授权头
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return Response.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    try {
      const formData = await request.formData();
      const imageFile = formData.get('image') as File;

      if (!imageFile) {
        return Response.json(
          { success: false, error: 'No image file provided' },
          { status: 400 }
        );
      }

      // 验证文件类型
      if (!imageFile.type.startsWith('image/')) {
        return Response.json(
          { success: false, error: 'File must be an image' },
          { status: 400 }
        );
      }

      // 验证文件大小 (10MB)
      if (imageFile.size > 10 * 1024 * 1024) {
        return Response.json(
          { success: false, error: 'File size must be less than 10MB' },
          { status: 400 }
        );
      }

      // 从请求头获取尺寸参数
      const imageSize = request.headers.get('X-Image-Size') || 'preview';

      // 调用 Remove.bg API
      const removeBgForm = new FormData();
      removeBgForm.append('image_file', imageFile);
      removeBgForm.append('size', imageSize);
      removeBgForm.append('format', 'png');

      const response = await fetch('https://api.remove.bg/v1.0/removebg', {
        method: 'POST',
        headers: {
          'X-Api-Key': env.REMOVE_BG_API_KEY,
        },
        body: removeBgForm,
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Remove.bg API error:', errorText);
        return Response.json(
          { success: false, error: `Remove.bg API error: ${response.status}` },
          { status: 500 }
        );
      }

      // 读取图片数据
      const imageBuffer = await response.arrayBuffer();
      
      // 转换为 base64
      const base64 = btoa(
        String.fromCharCode(...new Uint8Array(imageBuffer))
      );

      // 添加 CORS 头
      const headers = {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Authorization, X-Image-Size',
      };

      return new Response(
        JSON.stringify({
          success: true,
          imageData: base64,
          size: imageSize,
        }),
        { headers }
      );

    } catch (error) {
      console.error('Worker error:', error);
      return Response.json(
        { success: false, error: 'Internal server error' },
        { status: 500 }
      );
    }
  },
};