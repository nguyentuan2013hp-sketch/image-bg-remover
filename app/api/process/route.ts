import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const image = formData.get('image') as File;

    if (!image) {
      return NextResponse.json(
        { error: 'No image provided' },
        { status: 400 }
      );
    }

    // 验证文件类型
    if (!image.type.startsWith('image/')) {
      return NextResponse.json(
        { error: 'File must be an image' },
        { status: 400 }
      );
    }

    // 验证文件大小 (10MB)
    if (image.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'File size must be less than 10MB' },
        { status: 400 }
      );
    }

    // 调用 Cloudflare Worker
    const workerUrl = process.env.WORKER_URL;
    const workerApiToken = process.env.WORKER_API_TOKEN;

    if (!workerUrl || !workerApiToken) {
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

    const workerFormData = new FormData();
    workerFormData.append('image', image);

    const workerResponse = await fetch(workerUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${workerApiToken}`,
        'X-Image-Size': 'preview', // 使用preview尺寸节省成本
      },
      body: workerFormData,
    });

    if (!workerResponse.ok) {
      const errorData = await workerResponse.json().catch(() => ({}));
      return NextResponse.json(
        { error: errorData.error || 'Worker processing failed' },
        { status: workerResponse.status }
      );
    }

    const result = await workerResponse.json();
    
    if (!result.success) {
      return NextResponse.json(
        { error: result.error || 'Processing failed' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      imageData: result.imageData,
    });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export const runtime = 'nodejs';
export const maxDuration = 30; // 最长30秒
