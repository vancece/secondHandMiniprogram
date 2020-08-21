/*
 * @Descripttion: 
 * @version:  
 * @Author: Ghost
 * @Date: 2020-08-14 17:50:12
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-20 15:35:32
 */
//app.js
App({
    onLaunch: function () {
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
// * @LastChangeTime: 15:02
// * @Declaration: 用户进入小程序，初始用户信息
//0.检测存储userData缓存
        console.log("0.检测存储userData缓存")
        wx.getStorage({
            key: 'userData',
            success(){
                console.log("0.存在")
            },
            fail() {
                console.log("0.不存在")
            }
        })
//1.进入小程序，云调用云函数检测数据库是否存在该用户
        console.log('app.js:进入小程序，云调用云函数检测数据库是否存在该用户');
        wx.cloud.callFunction({
            name: 'checkUserExit',
            data: {}
        }).then(res => {
            console.log("检测存在结果");
            if (res.result.exit) {
                //1.1.云调用函数更新用户信息,,返回用户的全部信息
                console.log('用户已注册');
                // 更新用户最后登录时间
                console.log('app.js:更新用户最后登录时间');
                wx
                    .cloud
                    .callFunction({
                        name: 'updateUserLastLoginTime',
                        data: {}
                    })
                    .then(res => {
                        // 获取用户的全部信息
                        console.log('app.js:从数据库获取用户的全部信息');
                        wx
                            .cloud
                            .callFunction({
                                name: 'getUserAllData',
                                data: {}
                            })
                            .then(res => {
                                console.log('用户信息:', res.result.data[0]);
                                this.globalData.userData = res.result.data[0];
                            })
                            .then(res => {
                                //1.2 查看用户是否已授权
                                if (this.globalData.userData.isAuthorize) {
                                    var that = this;
                                    console.log("用户已经授权获取信息");
                                    // 2.1调用getUserInfo,更新本地数据
                                    wx.getUserInfo({
                                        success: function (res) {
                                            var userInfo = res.userInfo
                                            that.globalData.userData.useName = userInfo.nickName;
                                            that.globalData.userData.imageUrl = userInfo.avatarUrl;
                                            that.globalData.userData.gender = userInfo.gender;
                                            that.globalData.userData.province = userInfo.province;
                                            that.globalData.userData.city = userInfo.city;
                                            that.globalData.userData.country = userInfo.country;
                                        }
                                    });
                                    console.log("更新后的信息为：", this.globalData.userData);
                                } else {
                                    console.log("用户未授权获取信息");
                                    console.log(this.globalData.userData);
                                }
                            })
                            .then(res => {
                                //2.4调用云函数更新数据库数据
                                wx.cloud.callFunction({
                                    name: 'updateUserData',
                                    data: {
                                        userData: this.globalData.userData
                                    }
                                })
                                    .then(res => {
                                        console.log("更新数据后")
                                        this.globalData.userData.lastLoginTime = res.result.lastLoginTime;
                                        console.log(this.globalData.userData);
                                    })
                                    //设置已经初始化userData
                                    .then(res => {
                                        this.globalData.userDataInitFinished = true;
                                    });
                            })
                            .catch(console.error);
                    })

            } else {
                console.log('用户未注册');
                //3.记录库新增一条记录，设置OpenId,随机设置名字，设置未授权状态
                wx
                    .cloud
                    .callFunction({
                        name: 'insertNewUserWithEmptyData',
                        data: {}
                    })
                    .then(res => {
                        console.log("数据库新增一条记录，设置OpenId,随机设置名字，设置未授权状态返回结果");
                        console.log(res);
                    })
                    .then(() => {
                        //3.1.返回用户的全部信息
                        wx
                            .cloud
                            .callFunction({
                                name: 'getUserAllData',
                                data: {}
                            })
                            .then(res => {
                                console.log('用户信息:', res.result.data[0]);
                                console.log('用户信息:', res.result.data[0]);
                                this.globalData.userData = res.result.data[0];
                            })
                            .then(res => {
                                //设置已经初始化userData
                                this.globalData.userDataInitFinished = true;
                            })
                            .catch(console.error);
                    });
            }
        }).catch(console.error);


    },
    globalData: {
        userData: {}
        ,
        userDataInitFinished: false
    }
    ,
})
