Component({
    properties: {},
    data: {},
    methods: {
        buttonClick00: function () {
            wx.chooseImage({
                success: chooseResult => {
                    var filePath = chooseResult.tempFilePaths[0];
                    var reallyPath;
                    wx.compressImage({
                        src: filePath, // 图片路径
                        quality: 100, // 压缩质量
                        success: result => {
                            reallyPath = result.tempFilePath;
                            // 将图片上传至云存储空间
                            wx.cloud.uploadFile({
                                // 指定上传到的云路径
                                cloudPath: '100.png',
                                // 指定要上传的文件的小程序临时文件路径
                                filePath: reallyPath,
                                // 成功回调
                                success: res => {
                                    console.log('上传成功', res)
                                },
                            })
                        }
                    })
                },
            })
        },
        buttonClick: function () {
            wx.chooseImage({
                success: chooseResult => {
                    var filePath = chooseResult.tempFilePaths[0];
                    var reallyPath;
                    wx.compressImage({
                        src: filePath, // 图片路径
                        quality: 80, // 压缩质量
                        success: result => {
                            reallyPath = result.tempFilePath;
                            // 将图片上传至云存储空间
                            wx.cloud.uploadFile({
                                // 指定上传到的云路径
                                cloudPath: '80.png',
                                // 指定要上传的文件的小程序临时文件路径
                                filePath: reallyPath,

                                // 成功回调
                                success: res => {
                                    console.log('上传成功', res)
                                },
                            })
                        }
                    })
                },
            })
        },

        buttonClick40: function () {
            wx.chooseImage({
                success: chooseResult => {
                    var filePath = chooseResult.tempFilePaths[0];
                    var reallyPath;
                    wx.compressImage({
                        src: filePath, // 图片路径
                        quality: 40, // 压缩质量
                        success: result => {
                            reallyPath = result.tempFilePath;
                            // 将图片上传至云存储空间
                            wx.cloud.uploadFile({
                                // 指定上传到的云路径
                                cloudPath: '40.png',
                                // 指定要上传的文件的小程序临时文件路径
                                filePath: reallyPath,

                                // 成功回调
                                success: res => {
                                    console.log('上传成功', res)
                                },
                            })
                        }
                    })
                },
            })
        },

        buttonClick10: function () {
            wx.chooseImage({
                success: chooseResult => {
                    var filePath = chooseResult.tempFilePaths[0];
                    var reallyPath;
                    wx.compressImage({
                        src: filePath, // 图片路径
                        quality: 10, // 压缩质量
                        success: result => {
                            reallyPath = result.tempFilePath;
                            // 将图片上传至云存储空间
                            wx.cloud.uploadFile({
                                // 指定上传到的云路径
                                cloudPath: '10.png',
                                // 指定要上传的文件的小程序临时文件路径
                                filePath: reallyPath,
                                // 成功回调
                                success: res => {
                                    console.log('上传成功', res)
                                },
                            })
                        }
                    })
                },
            })
        },

        buttonClick0: function () {
            wx.chooseImage({
                success: chooseResult => {
                    var filePath = chooseResult.tempFilePaths[0];
                    var reallyPath;
                    wx.compressImage({
                        src: filePath, // 图片路径
                        quality: 1, // 压缩质量
                        success: result => {
                            reallyPath = result.tempFilePath;
                            // 将图片上传至云存储空间
                            wx.cloud.uploadFile({
                                // 指定上传到的云路径
                                cloudPath: '1.png',
                                // 指定要上传的文件的小程序临时文件路径
                                filePath: chooseResult.tempFilePaths[0],
                                // 成功回调
                                success: res => {
                                    console.log('上传成功', res)
                                },
                            })
                        }
                    })
                },
            })
        },


    }
});
