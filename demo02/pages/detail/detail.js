const app = getApp();
Page({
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
        //留言/回复的对象openId
        responseTarget: '',
    },
    onLoad(option) {
        this.initEverThing(option).then(() => {
            let tempTime = app.globalData.userData.lastLoginTime;
            tempTime = tempTime.substring(0, app.globalData.userData.lastLoginTime.length - 8);
            this.data.processedLastLoginTime = tempTime
        }).then(() => {
            //更新视图
            console.log("更新视图")
            //更新留言板
            this.initLeaveMessage();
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
            return
        }
        //发送到数据库

        //每次push之后记得将responseTarget改为空
        //1.如果目标是空的，代表不回复任何人，直接留言
        const that = this;
        if (!this.data.responseTarget) {
            // 获取时间
            wx.cloud.callFunction({
                name: 'getTime',
                data: {}
            }).then((res) => {
                //包装数据
                const data = {
                    "commenterOpenid": "AOpenid",
                    "message": e.detail.message,
                    "time": res.result.time,
                    "username": app.globalData.userData.username,
                    "identified": app.globalData.userData.identified,
                    "imageUrl": app.globalData.userData.imageUrl,
                    "response": []
                };
                this.pushOneMessageToLeaveMessage(data);
            })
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


        //一。查询商品数据
        // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!const targetId = option._id;
        // const targetId = '65825b355f411d0b001af80136bec092'
        const targetId = option._id;
        await wx.cloud.callFunction({
            name: 'getProcessedGoodsDataByDefaultGoodsId',
            data: {
                _id: targetId
            }
        }).then((res) => {
            console.log("getProcessedGoodsDataByDefaultGoodsId获取到数据",res)
            that.data.goodsData = res.result;
            that.data.swiperList = res.result.picturesUrl
            //隐藏加载框
            that.hideLoadingModal();
        }).then(() => {
            //如果没有图片，隐藏图片
            if (that.data.swiperList.length === 0) {
                that.hidePhotoDisplay();
            }
        });

        //一。查询商品留言被加工后的数据

    },
    //initDataOnLaunch
    async initDataOnLaunch() {
        this.data.userData = app.globalData.userData
    },
    //隐藏图片展示
    hidePhotoDisplay() {
        this.setData({
            animation: 'scale-up'
        });
        setTimeout(() => {
            this.setData({
                animation: '',
                photoDisplayExit: false
            })
        }, 1000)
    },
    //留言板增加一条留言信息
    pushOneMessageToLeaveMessage(data) {
        this.selectComponent("#leave-message-box").childPushComment(data)
    },
    //滚动到底部
    scrollToBottom() {
        //滚动到底部
        let query = wx.createSelectorQuery();
        query.select('#bottom').boundingClientRect();
        // 执行查询
        query.exec(ele => {
            let e = ele[0];
            wx.pageScrollTo({
                scrollTop: e.top,
            });
        })
    },
    //初始化留言板数据
    initLeaveMessage() {
        var data = [
            {
                "commenterOpenid": "o78Ah5db2_rU17LsTYArtsmMocf8",
                "message": "大爷在这儿",
                "time": "2020年8月17日14点52分",
                "username": "大爷",
                "identified": true,
                "imageUrl": "https://thirdwx.qlogo.cn/mmopen/vi_32/VCibicCsgOTabsCvClDsvkvhqpl9Cgt8aic2xYJxZEibSUmID8WzMEXAucReRddgBon7LCp2eiaf6iad8NMt6XRBM5oA/132",
                "response": [
                    {
                        "responderOpenid": "o78Ah5ev393S0TztSYjY11HUYVpM",
                        "imageUrl": "https://thirdwx.qlogo.cn/mmopen/vi_32/DYAIOgq83epw08kkxQNnbELpp2PySBIplwt2hiaYSBQLZ7BmfApPVteUQsCpYsQsf8K1lSPiaH7Ew8qaicibgiaicp0g/132",
                        "message": "爸爸好",
                        "time": "2020年8月17日14点52分",
                        "username": "儿子",
                        "identified": true,
                        "secondResponse": [
                            {
                                "responderOpenid": "o78Ah5db2_rU17LsTYArtsmMocf8",
                                "toOpenid": "o78Ah5ev393S0TztSYjY11HUYVpM",
                                "message": "不 我是你大爷",
                                "username": "大爷"
                            }
                        ]
                    }
                ]
            },
            {
                "commenterOpenid": "o78Ah5db2_rU17LsTYArtsmMocf8",
                "message": "hello",
                "time": "2020年8月17日14点52分",
                "username": "大爷",
                "identified": true,
                "imageUrl": "https://thirdwx.qlogo.cn/mmopen/vi_32/VCibicCsgOTabsCvClDsvkvhqpl9Cgt8aic2xYJxZEibSUmID8WzMEXAucReRddgBon7LCp2eiaf6iad8NMt6XRBM5oA/132",
                "response": [
                    {
                        "responderOpenid": "o78Ah5ev393S0TztSYjY11HUYVpM",
                        "imageUrl": "https://thirdwx.qlogo.cn/mmopen/vi_32/DYAIOgq83epw08kkxQNnbELpp2PySBIplwt2hiaYSBQLZ7BmfApPVteUQsCpYsQsf8K1lSPiaH7Ew8qaicibgiaicp0g/132",
                        "message": "hello 爸爸",
                        "time": "2020年8月17日14点52分",
                        "username": "儿子",
                        "identified": true,
                        "secondResponse": [
                            {
                                "responderOpenid": "o78Ah5db2_rU17LsTYArtsmMocf8",
                                "toOpenid": "o78Ah5ev393S0TztSYjY11HUYVpM",
                                "message": "儿子好啊",
                                "username": "大爷"
                            }
                        ]
                    }
                ]
            }
        ];
        //进行初始化
        this.selectComponent("#leave-message-box").childInitComment(data)
    }
})
