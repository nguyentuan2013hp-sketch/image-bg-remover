# 图像背景移除网站 - 实施计划

**日期:** 2024-03-17  
**项目:** image-bg-remover  
**文档路径:** `projects/image-bg-remover/docs/plans/2024-03-17-implementation-plan.md`  
**设计文档:** `../../docs/plans/2024-03-17-image-bg-remover-design.md`

---

## 项目结构

```
image-bg-remover/
├── app/
│   ├── __init__.py
│   ├── main.py                 # Flask主应用
│   ├── config.py               # 配置
│   ├── services/
│   │   ├── __init__.py
│   │   └── image_processor.py  # 图片处理服务
│   ├── routes/
│   │   ├── __init__.py
│   │   └── api.py              # API路由
│   └── utils/
│       ├── __init__.py
│       └── storage.py          # 文件存储工具
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── main.js
├── templates/
│   └── index.html
├── tests/
│   ├── __init__.py
│   ├── conftest.py
│   ├── test_api.py
│   └── test_processor.py
├── requirements.txt
├── requirements-dev.txt
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

---

## 实施任务清单

### Phase 1: 项目初始化（0.5小时 - 5个任务）

#### 任务 1.1: 创建项目目录结构
**时间:** 2分钟  
**文件:** 目录结构创建  
**TDD:** 无需测试

**脚本:**
```bash
mkdir -p image-bg-remover/{app/{services,routes,utils},static/{css,js},templates,tests}
```

**验证:** 所有目录存在

---

#### 任务 1.2: 初始化 Git 和 .gitignore
**时间:** 2分钟  
**文件:** `.gitignore`  
**TDD:** 无需测试

**操作:**
```bash
cd image-bg-remover
git init
```

---

#### 任务 1.3: 创建 README.md 和依赖文件
**时间:** 3分钟  
**文件:** `README.md`, `requirements.txt`, `requirements-dev.txt`  
**TDD:** 无需测试

---

#### 任务 1.4: 创建环境配置文件
**时间:** 3分钟  
**文件:** `.env.example`, `app/config.py`  
**TDD:** 无需测试

**验证:** 配置能正确加载

---

#### 任务 1.5: 初始化提交
**时间:** 1分钟  
**操作:** `git add . && git commit -m "Initial commit: Project setup"`  
**验证:** git log 显示提交

---

### Phase 2: 后端开发（1.5小时 - 6个任务）

#### 任务 2.1: 实现 Storage 工具类（TDD）
**时间:** 5分钟  
**测试:** `tests/test_storage.py`（先写）  
**实现:** `app/utils/storage.py`  
**验证:** pytest tests/test_storage.py -v

**功能:**
- generate_filename(): 生成随机文件名
- allowed_file(): 验证文件类型
- create_directories(): 创建目录
- get_upload/processed_path(): 获取文件路径

---

#### 任务 2.2: 实现 ImageProcessor 服务（TDD）
**时间:** 8分钟  
**测试:** `tests/test_processor.py`（先写）  
**实现:** `app/services/image_processor.py`  
**验证:** pytest tests/test_processor.py -v

**功能:**
- remove_background(): 调用 rembg 移除背景
- validate_image(): 验证图片有效性
- 错误处理和日志

---

#### 任务 2.3: 实现 API 上传接口（TDD）
**时间:** 10分钟  
**测试:** `tests/test_api.py`（先写）  
**实现:** `app/routes/api.py` - POST /api/upload  
**验证:** pytest tests/test_api.py::test_upload_valid_image -v

**功能:**
- 接收 multipart/form-data
- 验证文件类型和大小
- 保存上传文件
- 调用 processor 处理
- 返回 JSON: {success, filename, urls}

---

#### 任务 2.4: 实现 API 下载接口（TDD）
**时间:** 5分钟  
**测试:** `tests/test_api.py`（扩展）  
**实现:** `app/routes/api.py` - GET /api/download/<type>/<filename>  
**验证:** pytest tests/test_api.py::test_download_processed -v

**功能:**
- 验证文件存在
- 返回文件内容
- 404 处理

---

#### 任务 2.5: 集成 Flask 应用
**时间:** 3分钟  
**文件:** `app/__init__.py`, `app/main.py`  
**验证:** flask run --app app.main 能启动

---

#### 任务 2.6: 添加错误处理和日志
**时间:** 3分钟  
**文件:** `app/main.py`, `app/routes/api.py`  
**验证:** 手动测试错误场景

---

### Phase 3: 前端开发（1小时 - 5个任务）

#### 任务 3.1: 创建基础 HTML 模板
**时间:** 5分钟  
**文件:** `templates/index.html`  
**验证:** 浏览器能访问 /

**功能:**
- Pico.css 基础样式
- Dropzone 拖拽区域
- 进度条
- 结果展示区

---

#### 任务 3.2: 添加 CSS 样式
**时间:** 5分钟  
**文件:** `static/css/style.css`  
**验证:** 样式正确应用

**功能:**
- Dropzone 高亮效果
- 结果卡片布局
- 原图/结果对比
- 下载按钮

---

#### 任务 3.3: 实现 JavaScript 上传逻辑
**时间:** 10分钟  
**文件:** `static/js/main.js`  
**验证:** 能拖拽上传

**功能:**
- 拖拽事件处理
- 文件验证（类型、大小）
- FormData 上传
- 进度更新
- 结果显示

---

#### 任务 3.4: 实现批量处理
**时间:** 5分钟  
**文件:** `static/js/main.js`（扩展）  
**验证:** 能上传多张图片

**功能:**
- 循环处理多个文件
- 每个文件独立显示结果
- 总体进度更新

---

#### 任务 3.5: 添加响应式优化
**时间:** 3分钟  
**文件:** `static/css/style.css`（媒体查询）  
**验证:** 手机端显示正常

---

### Phase 4: Docker 部署（0.5小时 - 3个任务）

#### 任务 4.1: 创建 Dockerfile
**时间:** 5分钟  
**文件:** `Dockerfile`  
**验证:** docker build -t image-bg-remover .

**功能:**
- Python 3.9 slim
- 系统依赖安装
- 复制代码
- 下载模型
- 暴露端口 5000

---

#### 任务 4.2: 创建 docker-compose.yml
**时间:** 3分钟  
**文件:** `docker-compose.yml`  
**验证:** docker-compose config 配置正确

**功能:**
- 服务定义
- 端口映射 5000:5000
- 卷挂载
- 健康检查

---

#### 任务 4.3: 创建部署脚本
**时间:** 5分钟  
**文件:** `deploy.sh`  
**验证:** 脚本可执行且功能完整

---

### Phase 5: 测试和优化（0.5小时 - 3个任务）

#### 任务 5.1: 集成测试
**时间:** 10分钟  
**文件:** `tests/test_integration.py`  
**验证:** pytest tests/test_integration.py -v

**功能:**
- 完整流程测试（上传→处理→下载）
- 错误场景测试
- 性能基准测试

---

#### 任务 5.2: 添加示例图片
**时间:** 2分钟  
**文件:** `examples/` 目录  
**验证:** 示例图片展示正常

---

#### 任务 5.3: 最终验证和文档更新
**时间:** 5分钟  
**文件:** README.md（完善）  
**操作:**  
- 完整手动测试所有功能
- 更新 README 部署说明
- 提交所有代码

---

## 总计

- **总任务数:** 23 个
- **预计总时间:** 约 4.5 小时
- **平均任务耗时:** 10-12 分钟

---

## 开发流程

对于每个任务：

1. **写测试**（如果是TDD任务）
2. **运行测试**（必须失败）
3. **实现代码**
4. **运行测试**（必须通过）
5. **提交代码**

**提交信息格式:**
```
task(模块): 简要描述

详细描述（可选）

Closes #任务编号
```

---

## 后续可选功能

- [ ] 批量zip上传
- [ ] 处理历史记录查看
- [ ] 删除已处理图片
- [ ] 添加用户认证
- [ ] 使用GPU加速
- [ ] 添加API密钥
- [ ] 添加文件压缩
- [ ] 添加图片质量调整

---

## 部署检查清单

部署前确认：
- [ ] 所有测试通过
- [ ] 手动测试完成
- [ ] Dockerfile 构建成功
- [ ] docker-compose 启动正常
- [ ] 环境变量配置正确
- [ ] 日志目录可写
- [ ] 上传/处理目录可写
- [ ] 端口 5000 可访问
- [ ] README 文档完整

---

**下一步：**

请选择执行方式：

1. **子代理驱动**（推荐） - 我会为每个任务 spawn 子代理完成
2. **你手动执行** - 我提供任务清单，你自己完成

选择后，我将开始第一阶段任务！