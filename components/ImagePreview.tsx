'use client';

interface ImagePreviewProps {
  originalImage: string;
  processedImage: string | null;
  isProcessing: boolean;
  onReset: () => void;
}

export default function ImagePreview({
  originalImage,
  processedImage,
  isProcessing,
  onReset,
}: ImagePreviewProps) {
  const handleDownload = () => {
    if (!processedImage) return;

    const link = document.createElement('a');
    link.href = processedImage;
    link.download = 'image_without_bg.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gray-50 px-6 py-3 border-b">
            <h3 className="font-semibold text-gray-800">📸 原始图片</h3>
          </div>
          <div className="p-6">
            <img
              src={originalImage}
              alt="原始图片"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gray-50 px-6 py-3 border-b">
            <h3 className="font-semibold text-gray-800">✨ 处理后</h3>
          </div>
          <div className="p-6">
            {!processedImage ? (
              <div className="flex items-center justify-center h-48 bg-gray-100 rounded-lg">
                {isProcessing ? (
                  <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                    <p className="mt-2 text-gray-600">正在移除背景...</p>
                  </div>
                ) : (
                  <p className="text-gray-400">等待处理...</p>
                )}
              </div>
            ) : (
              <img
                src={processedImage}
                alt="处理后图片"
                className="w-full h-auto rounded-lg"
              />
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-4">
        <button
          onClick={handleDownload}
          disabled={!processedImage || isProcessing}
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          📥 下载结果
        </button>

        <button
          onClick={onReset}
          disabled={isProcessing}
          className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          🔄 处理新图片
        </button>
      </div>

      {isProcessing && (
        <div className="text-center text-gray-600">
          <p>正在调用 Remove.bg API 处理图片，这可能需要几秒钟...</p>
        </div>
      )}

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 mb-2">💡 使用提示</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• 处理后的图片为 PNG 格式，背景透明</li>
          <li>• 每天免费处理额度有限，请合理使用</li>
          <li>• 如需更高清效果，请访问 remove.bg 官网</li>
        </ul>
      </div>
    </div>
  );
}