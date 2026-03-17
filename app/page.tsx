'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Toaster, toast } from 'react-hot-toast';
import ImagePreview from '@/components/ImagePreview';

export default function Home() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      toast.error('文件大小不能超过10MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setOriginalImage(reader.result as string);
    };
    reader.readAsDataURL(file);

    await processImage(file);
  }, []);

  const processImage = async (file: File) => {
    setIsProcessing(true);
    const loadingToast = toast.loading('正在处理图片...');

    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch('/api/process', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || '处理失败');
      }

      setProcessedImage(`data:image/png;base64,${result.imageData}`);
      toast.success('处理成功！', { id: loadingToast });
    } catch (error) {
      console.error('Error:', error);
      toast.error(error instanceof Error ? error.message : '处理失败，请重试', {
        id: loadingToast,
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png'],
    },
    multiple: false,
    disabled: isProcessing,
  });

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <Toaster position="top-right" />
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🖼️ 图像背景移除工具
          </h1>
          <p className="text-lg text-gray-600">
            快速、简单、免费 - 基于 Remove.bg API
          </p>
        </div>

        {!originalImage ? (
          <div
            {...getRootProps()}
            className={`
              border-2 border-dashed rounded-2xl p-16 text-center cursor-pointer
              transition-all duration-300 bg-white shadow-lg
              ${isDragActive ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 hover:border-gray-400'}
              ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            <input {...getInputProps()} />
            <div className="space-y-4">
              <div className="text-6xl">📸</div>
              <h2 className="text-2xl font-semibold text-gray-800">
                {isDragActive ? '松开上传' : '拖拽图片到这里'}
              </h2>
              <p className="text-gray-500">
                或者点击选择图片<br />
                <span className="text-sm">支持 JPG, PNG 格式，最大 10MB</span>
              </p>
            </div>
          </div>
        ) : (
          <ImagePreview
            originalImage={originalImage}
            processedImage={processedImage}
            isProcessing={isProcessing}
            onReset={() => {
              setOriginalImage(null);
              setProcessedImage(null);
            }}
          />
        )}
      </div>
    </main>
  );
}
