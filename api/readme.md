## 起环境
1. 依赖于minio(../docker/readme.md)启动完成打开 http://localhost:9001 ，使用用户名密码（参考）创建Access Keys。
2. 配置上一步中得到的accessKey,secretKey于application.yml中
3. 依赖于mysql82数据库
4. 依赖于docker
5. 依赖于 `heartexlabs/annotationLabel-studio:20240307.060704-develop-40e174b44` 镜像

## docker
docker的版本不能过低(最低版本20.10.21, 可以使用docker --version查看)，因为当前项依赖的 `heartexlabs/annotationLabel-studio:20240307.060704-develop-40e174b44` 构建于新版本，当本地docker版本过低时，将报如下错误，导致容器无法启动：

```
OpenBLAS blas_thread_init: pthread_create failed for thread 1 of 3: Operation not permitted
```

这虽然可以使用`--security-opt seccomp:unconfined`参数来解决，但在后台的代码中，并没有对低版本的docker进行处理。



## api
https://min.io/docs/minio/linux/developers/java/API.html

https://labelstud.io/guide/webhooks

https://labelstud.io/guide/api