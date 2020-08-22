const app = getApp();
Page({
    tapName: function (event) {
        console.log(event);
        that.setData({commentBarShow: true});
        console.log(this.data.commentBarShow);
    },
    data: {
        cfBg: false,
        //商品数据
        goodsData: {},
        userData: {},
        processedLastLoginTime: "",
        //展示图片的列表
        swiperList: [],
        //动画
        animation: '',
        //控制图片展示栏是否显示
        photoDisplayExit: true,
    },
    onLoad(option) {
        this.initEverThing(option).then(() => {
            console.log("修改时间")
            console.log(app.globalData.userData)
            console.log(app.globalData.userData.lastLoginTime)
            let tempTime = app.globalData.userData.lastLoginTime;
            console.log(tempTime)
            console.log(app.globalData.userData.lastLoginTime)
            tempTime = tempTime.substring(0, app.globalData.userData.lastLoginTime.length - 8);
            this.data.processedLastLoginTime = tempTime
        }).then(() => {
            //更新视图
            console.log("更新视图")
            this.setData({
                goodsData: this.data.goodsData,
                userData: this.data.userData,
                swiperList: this.data.swiperList,
                processedLastLoginTime: this.data.processedLastLoginTime
            })
        })

    },
    // 底部组件
    //父组件处理子组件按钮点击函数
    parentButtonTap: function (e) {
        console.log("父：组件收到按下按钮信息" + e.detail.message);
        //如果消息为空，设置聚焦
        if (!e.detail.message) {
            this.parentFocusInput();
        }
    },
    //父组件处理子组件要求改变遮罩状态
    parentChangeBg: function (e) {
        console.log("父：收到改变遮罩信息", e.detail.value);
        this.setData({
            cfBg: e.detail.value
        })
        if (this.data.cfBg) {
            console.log("父：遮罩开启")
        } else {
            console.log("父: 遮罩关闭");
        }
    },
    //父组件调用id为send-message-bar的清除input方法
    clearInput: function () {
        // console.log(this.selectComponent("#send-message-bar").data);
        this.selectComponent("#send-message-bar").childClearInput();
    },
    //当遮罩被触碰到时
    tapBg: function () {
        console.log("父，遮罩被触碰");
        this.setData({
            cfBg: false
        });
        this.selectComponent("#send-message-bar").hideEmoji();
    },
    //子组件最左边的按钮按下时触发的事件
    parentLeftIconPassed: function (e) {
        console.log("父：输入框最左边的按钮被按下");
        if (e.detail.isDefault) {
            console.log("    是默认按钮");
        } else {
            console.log("    不是默认按钮");
        }

        console.log("父：切换最左边按钮样式")
        this.parentChangeLeftIcon();
    },
    //修改按钮状态
    parentChangeLeftIcon: function () {
        this.selectComponent("#send-message-bar").childChangeLeftIcon();
    },
    //聚焦于子组件上
    parentFocusInput: function () {
        console.log("父：调用子组件函数设置聚焦");
        this.selectComponent("#send-message-bar").setFocus();
    },
    //等待加载框
    //显示loading-modal
    showLoadingModal() {
        this.selectComponent("#modal-loading").showLoadingModal();
    },
    //隐藏loading-modal
    hideLoadingModal() {
        this.selectComponent("#modal-loading").hideLoadingModal();
    },
    //初始化
    async initEverThing(option) {
        const that = this;
        //等待首页加载完全局变量数据,并初始化数据
        if (!app.globalData.userDataInitFinished) {
            that.showLoadingModal();
            setTimeout(() => {
                if (!app.globalData.userDataInitFinished) {
                    setTimeout(() => {
                        if (!app.globalData.userDataInitFinished) {
                            console.error("等待首页数据加载超时");
                        } else {
                            that.initDataOnLaunch();
                        }
                    }, 2000)
                } else {
                    that.initDataOnLaunch();
                }
            }, 1000)
        } else {
            that.initDataOnLaunch();
        }


        //查询商品数据
        // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!const targetId = option._id;
        const targetId = '65825b355f411d0b001af80136bec092'
        console.log("页面加载，收到参数")
        console.log("detail", option._id);
        await wx.cloud.callFunction({
            name: 'getGoodsDataByDefaultId',
            data: {
                _id: targetId
            }
        }).then((res) => {
            console.log("设置数组")
            that.data.goodsData = res.result.data;
            that.data.swiperList = res.result.data.picturesUrl
            //隐藏加载框
            that.hideLoadingModal();
        }).then(() => {
            //如果没有图片，隐藏图片
            if (that.data.swiperList.length === 0) {
                that.hidePhotoDisplay();
            }
        });
    },
    //initDataOnLaunch
    async initDataOnLaunch() {
        this.data.userData = app.globalData.userData.data
    },
    //隐藏图片展示
    hidePhotoDisplay() {
        console.log("tap")
        this.setData({
            animation: 'scale-up'
        });
        setTimeout(() => {
            this.setData({
                animation: '',
                photoDisplayExit: false
            })
        }, 1000)
    }
})
