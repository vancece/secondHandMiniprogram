/*
 * @Descripttion: 
 * @version:  
 * @Author: Ghost
 * @Date: 2020-08-14 17:50:12
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-22 15:46:37
 */
//app.js
App({
    onLaunch: function () {
        this.globalData.userDataInitFinished = false;
        const that = this;
        wx.cloud.init({
            env: "second-hand-5w4l0"
        });
        this.globalData.userDataInitFinished = false;
        //0.缓存测试

// * @FileName: app
// * @FilePath: I:\WeiXin\ershougou\demo02\app.js
// * @Author: vancece
// * @Email: vancece@outlook.com
// * @CreatedTime: 2020/8/20 15:02
// * @LastChangeTime: 2020年8月21日19:03:22
// * @Declaration: 用户进入小程序，初始用户信息
//0.检测存储userData缓存
        wx.getStorage({
            key: 'userData',
            success(res) {
                //0.1将缓存的userData设为全局变量的userData
                // console.log("app.js")
                // console.log(res)
                that.globalData.userData = res.data
                that.globalData.userDataInitFinished = true;
                //0.2调用云函数更新用户登录时间
                wx
                    .cloud
                    .callFunction({
                        name: 'updateUserLastLoginTime',
                        data: {}
                    })
                    .then(res => {
                        // 获取用户的全部信息
                        wx
                            .cloud
                            .callFunction({
                                name: 'getUserAllData',
                                data: {}
                            })
                            .then(res => {
                                //0.3更新本地用户登录时间
                                that.globalData.userData = res.result.data[0];
                                wx.setStorage({
                                    key: 'userData',
                                    data: that.globalData.userData
                                });
                            })
                            .then(() => {
                                //1.2 查看用户是否已授权
                                if (that.globalData.userData.isAuthorize) {
                                    // 2.1调用getUserInfo,更新本地数据
                                    wx.getUserInfo({
                                        lang: 'zh_CN',
                                        success: function (res) {
                                            const userInfo = res.userInfo;
                                            //跳过
                                            if (!that.globalData.userData.username) {
                                                that.globalData.userData.username = userInfo.nickName;
                                            }

                                            that.globalData.userData.imageUrl = userInfo.avatarUrl;
                                            that.globalData.userData.gender = userInfo.gender;
                                            if (!that.globalData.userData.province) {
                                                that.globalData.userData.province = userInfo.province;
                                            }
                                            if (!that.globalData.userData.city) {
                                                that.globalData.userData.city = userInfo.city;
                                            }
                                            if (!that.globalData.userData.country) {
                                                that.globalData.userData.country = userInfo.country;
                                            }
                                            //2.2更新缓存UserData
                                            wx.setStorage({
                                                key: 'userData',
                                                data: that.globalData.userData
                                            })
                                        }
                                    });
                                } else {
                                }
                            })
                    });
                // 0.1将缓存的userData设为全局变量的userData
            },
            fail() {
                //1.进入小程序，云调用云函数检测数据库是否存在该用户
                wx.cloud.callFunction({
                    name: 'checkUserExit',
                    data: {}
                }).then(res => {
                    if (res.result.exit) {
                        //1.1.云调用函数更新用户信息,,返回用户的全部信息
                        // 更新用户最后登录时间
                        wx
                            .cloud
                            .callFunction({
                                name: 'updateUserLastLoginTime',
                                data: {}
                            })
                            .then(res => {
                                // 获取用户的全部信息
                                wx
                                    .cloud
                                    .callFunction({
                                        name: 'getUserAllData',
                                        data: {}
                                    })
                                    .then(res => {
                                        that.globalData.userData = res.result.data[0];
                                        that.globalData.userDataInitFinished = true;
                                    })
                                    .then(res => {
                                        //1.2 查看用户是否已授权
                                        if (that.globalData.userData.isAuthorize) {
                                            // 2.1调用getUserInfo,更新本地数据
                                            wx.getUserInfo({
                                                lang: 'zh_CN',
                                                success: function (res) {
                                                    const userInfo = res.userInfo;
                                                    //跳过
                                                    if (!that.globalData.userData.username) {
                                                        that.globalData.userData.username = userInfo.nickName;
                                                    }

                                                    that.globalData.userData.imageUrl = userInfo.avatarUrl;
                                                    that.globalData.userData.gender = userInfo.gender;
                                                    if (!that.globalData.userData.province) {
                                                        that.globalData.userData.province = userInfo.province;
                                                    }
                                                    if (!that.globalData.userData.city) {
                                                        that.globalData.userData.city = userInfo.city;
                                                    }
                                                    if (!that.globalData.userData.country) {
                                                        that.globalData.userData.country = userInfo.country;
                                                    }
                                                    //2.2更新缓存UserData
                                                    wx.setStorage({
                                                        key: 'userData',
                                                        data: that.globalData.userData
                                                    })
                                                },
                                                fail: function () {
                                                    console.log("getUserInfo失败")
                                                }
                                            });
                                        } else {

                                        }
                                    })
                                    .then(res => {
                                        //2.3调用云函数更新数据库数据
                                        wx.cloud.callFunction({
                                            name: 'updateUserData',
                                            data: {
                                                userData: that.globalData.userData
                                            }
                                        })
                                            .then(res => {
                                                that.globalData.userData.lastLoginTime = res.result.lastLoginTime;
                                            })
                                            //设置已经初始化userData
                                            .then(res => {
                                                that.globalData.userDataInitFinished = true;
                                            });
                                    })
                                    .catch(console.error);
                            })

                    } else {
                        //3.1记录库新增一条记录，设置OpenId,随机设置名字，设置未授权状态
                        wx
                            .cloud
                            .callFunction({
                                name: 'insertNewUserWithEmptyData',
                                data: {}
                            })
                            .then(res => {
                            })
                            .then(() => {
                                //3.2返回用户的全部信息
                                wx
                                    .cloud
                                    .callFunction({
                                        name: 'getUserAllData',
                                        data: {}
                                    })
                                    .then(res => {
                                        //3.3本地将返回的信息设置全局变量
                                        that.globalData.userData = res.result.data[0];
                                        that.globalData.userDataInitFinished = true;
                                        //3.4更新本地缓存userData
                                        wx.setStorage({
                                            key: 'userData',
                                            data: that.globalData.userData
                                        })
                                    })
                                    .catch(console.error);
                            });
                    }
                }).catch(console.error);
            }
        })


    },
    // 给子页面调用，升级页面数据
    updateUserData(obj) {
        this.globalData.userData = obj;
    },
    globalData: {
        userData: {},
        userDataInitFinished: false
    },
    initData(res) {
        this.globalData.userData = res.data;
        this.globalData.userDataInitFinished = true;
    }
})
