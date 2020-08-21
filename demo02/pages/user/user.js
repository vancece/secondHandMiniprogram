const app = getApp();
Page({
    data: {
        iconList: [{
            icon: 'people',
            color: 'red',
            badge: 120,
            name: '个人资料'
        }, {
            icon: 'likefill',
            color: 'orange',
            badge: 1,
            name: '我的收藏'
        }, {
            icon: 'footprint',
            color: 'yellow',
            badge: 0,
            name: '我的足迹'
        }, {
            icon: 'noticefill',
            color: 'olive',
            badge: 22,
            name: '新留言'
        }],
        gridCol: 4,
        skin: false,
        myInfo: {}
    },
    //页面加载
    onLoad() {
        const that = this;
        const app = getApp();
        //等待直到userData初始化完成
        console.log("user.js:onLoad")
        if (!app.globalData.userDataInitFinished) {
            console.log("user.js:用户数据未加载完毕,等待")
            this.showLoadingModal();

            //等待四秒的时间，其中每两秒都检查是否已经初始化用户数据了，十秒过后，即超时
            setTimeout(() => {
                if (app.globalData.userDataInitFinished) {
                    this.hideLoadingModal();
                    if (!app.globalData.userData.isAuthorize) {
                        this.selectComponent("#get-user-information-modal").showModal();
                    }
                } else {
                    setTimeout(() => {
                        if (app.globalData.userDataInitFinished) {
                            this.hideLoadingModal();
                            if (!app.globalData.userData.isAuthorize) {
                                this.selectComponent("#get-user-information-modal").showModal();
                            }
                        } else {
                            setTimeout(() => {
                                if (app.globalData.userDataInitFinished) {
                                    this.hideLoadingModal();
                                    if (!app.globalData.userData.isAuthorize) {
                                        this.selectComponent("#get-user-information-modal").showModal();
                                    }
                                } else {
                                    setTimeout(() => {
                                        if (app.globalData.userDataInitFinished) {
                                            this.hideLoadingModal();
                                            if (!app.globalData.userData.isAuthorize) {
                                                this.selectComponent("#get-user-information-modal").showModal();
                                            }
                                        }
                                    }, 4000)
                                    console.error("user等待数据初始化超时")
                                }
                            }, 3000);
                        }
                    }, 2000);
                }
            }, 1000);
        } else {
            console.log("user.js:用户数据加载完毕")
            //如果未授权，弹出模态框
            if (!app.globalData.userData.isAuthorize) {
                this.selectComponent("#get-user-information-modal").showModal();
            }
            //初始化页面数据
        }
    },
    //页面渲染完成后
    onReady() {
        this.setData({
            myInfo: app.globalData.userData
        })

    },

    tauch() {
        console.log(this.data.myInfo);
    },

    switchSex: function (e) {
        this.setData({
            skin: e.detail.value
        });
    },

    // ListTouch触摸开始
    ListTouchStart: function (e) {
        this.setData({
            ListTouchStart: e.touches[0].pageX
        })
    },

    // ListTouch计算方向
    ListTouchMove: function (e) {
        this.setData({
            ListTouchDirection: e.touches[0].pageX - this.data.ListTouchStart > 0 ? 'right' : 'left'
        })
    },

    // ListTouch计算滚动
    ListTouchEnd: function (e) {
        if (this.data.ListTouchDirection === 'left') {
            this.setData({
                modalName: e.currentTarget.dataset.target
            })
        } else {
            this.setData({
                modalName: null
            })
        }
        this.setData({
            ListTouchDirection: null
        })
    },
    //模态框组件
    // !!显示模态框
    // this.selectComponent("#get-user-information-modal").showModal();
    // !!隐藏模态框
    // this.selectComponent("#get-user-information-modal").hideModal();

    //模态框被点击关闭
    modalParentCloseClick() {
        console.log("模态框被关闭");
    },
    //模态框被点击取消
    modalParentCancelClick() {
        console.log("模态框被点击取消");
    },
    //模态框被点击确认
    modalParentConfirmClick() {
        console.log("模态框被点击确认");
    },
    //用户成功授权
    modalParentApplySuccess() {
        const that = this;
        console.log("用户成功授权");
        app.globalData.userData.isAuthorize = true;
        wx.setStorage({
            key: 'userData',
            data: app.globalData.userData
        })
        wx.cloud.callFunction({
            name: 'setIsAuthorize',
            data: {
                isAuthorize: true
            }
        }).then(res => {
            console.log("更新用户授权状态");
            console.log(res);
            console.log("user.js 获取用户信息");
            var targetUserData = app.globalData.userData;
            wx.getUserInfo({
                lang: 'zh_CN',
                success: function (res) {
                    console.log("getUserInfo的信息", res);
                    const userInfo = res.userInfo;
                    //跳过
                    targetUserData.username = userInfo.nickName;
                    targetUserData.imageUrl = userInfo.avatarUrl;
                    targetUserData.gender = userInfo.gender;
                    if (!targetUserData.province) {
                        targetUserData.province = userInfo.province;
                    }
                    if (!targetUserData.city) {
                        targetUserData.city = userInfo.city;
                    }
                    if (!targetUserData.country) {
                        targetUserData.country = userInfo.country;
                    }
                    app.updateUserData(targetUserData);
                    console.log("更改后的userData", app.globalData.userData);
                    //2.2更新缓存UserData
                    console.log("user.js 更新用户信息");
                    //调用云函数更新数据库数据
                    wx.cloud.callFunction({
                        name: 'updateUserData',
                        data: {
                            userData: targetUserData
                        }
                    })
                        .then(res => {
                            targetUserData.lastLoginTime = res.result.lastLoginTime;
                            app.updateUserData(targetUserData);
                            wx.setStorage({
                                key: 'userData',
                                data: targetUserData
                            })
                            //更新视图
                            that.setData({
                                myInfo: targetUserData
                            })
                        })
                }
            });
        })
    },
    //用户拒绝授权
    modalParentApplyFail() {
        console.log("用户拒绝授权");
    },
    //等待模态框
    //显示loading-modal
    showLoadingModal() {
        this.selectComponent("#modal-loading").showLoadingModal();
    },
    //隐藏loading-modal
    hideLoadingModal() {
        this.selectComponent("#modal-loading").hideLoadingModal();
    },
    //初始化页面数据


    //点击菜单栏跳转
    navigateTo(e) {
        switch (e.currentTarget.dataset.id) {
            case 0: {
                wx.navigateTo({
                    url: '../../pages/release/index'
                });
                break;
            }
            case 1: {
                wx.navigateTo({
                    url: '../../pages/sort/sort'
                });
                break;
            }
            case 2: {
                wx.navigateTo({
                    url: 'test?id=1',
                })
                break;
            }
            case 3: {
                wx.navigateTo({
                    url: '../../pages/hire/hire'
                });
                break;
            }
        }
    }
})
