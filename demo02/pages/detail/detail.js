const app = getApp();
Page({
    data: {
        cfBg: false,
        //商品数据
        goodsData: {},
        userData: {},
        ownerUserData: {},
        processedLastLoginTime: "",
        //展示图片的列表
        swiperList: [],
        //动画
        animation: '',
        //控制图片展示栏是否显示
        photoDisplayExit: true,
        //留言数据!
        commentData: [],
        //记录留言、回复的对象
        //  1.记录是否是普通的留言，不带有任何恢复
        isDefaultComment: true,
        //  2.记录是否是一级评论,和对应的是那一条留言（记录在commentData中）
        isOneComment: false,
        oneCommentIndex: -1,
        //  3.记录是否是二级恢复
        isSecondComment: false,
        secondCommentIndex: -1,
        thirdCommentIndex: -1,
        //是否开启一个新的回复
        startSecondComment: false,
        //记录窗口的高度
        windowHeight: 0,

        //显示的模态框的名字，用来控制是否显示模态框
        modalName: '',

        //記錄是否是售主
        isAuthorize: false,
    },
    onLoad(option) {
        wx.setNavigationBarTitle({
            title: '详情'
        })
        //console.log(option);//option是该商品的id
        //把该商品加入我的足迹
        wx.cloud.callFunction({
            // 需调用的云函数名
            name: 'addFootPrint',
            // 传给云函数的参数
            data: {
                goodsId: option,
            },
            // 成功回调
            complete: ()=>{}
        })


        //原本存在的
        let that = this;
        this.initEverThing(option).then(() => {
            let tempTime = app.globalData.userData.lastLoginTime;
            tempTime = tempTime.substring(0, app.globalData.userData.lastLoginTime.length - 8);
            this.data.processedLastLoginTime = tempTime
        }).then(() => {
            //更新视图
            //更新留言板
            this.initLeaveMessage();
            this.setData({
                goodsData: this.data.goodsData,
                userData: this.data.userData,
                swiperList: this.data.swiperList,
                processedLastLoginTime: this.data.processedLastLoginTime
            });


            //@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
            //查看当前用户是否是售主，如果是的话，隐藏掉聊天信息按钮\
            // if(app.globalData.userData.openid === this.data.goodsData.ownerWxid) {
            //     console.log("是售主，隐藏掉聊天按钮");
            //     that.hideChatButton();
            // }
        });

    },
    onReady() {
        // var height = wx.getSystemInfoSync().windowHeight;
        // this.setData({
        //     windowHeight: height
        // })
        // this.pageScrollToBottom();
    },
    // 底部组件
    //父组件处理子组件按钮点击函数
    parentButtonTap: async function (e) {
        //禁用发送按钮
        //如果消息为空，设置聚焦
        if (!e.detail.message) {
            this.parentFocusInput();
            return
        }
        this.disableButton();

        //在这里检查留言的信息是否合法
        const evilTextCheck = require("../../moudles/evilTextCheck/evilTextCheck.js");
        // console.log("await");
        let result = await evilTextCheck.evilTextCheck(e.detail.message);
        //如果含有敏感词汇的话
        if (!result.result) {
            wx.showToast({
                title: '请改敏感词汇' + result.evilWord,
                icon: 'none',
                duration: 2000
            });
            this.ableButton();
            return;
        }

        //发送到数据库

        //每次push之后记得将responseTarget改为空
        //1.如果是留言
        const that = this;
        if (this.data.isDefaultComment) {
            //包装传送数据

            wx.cloud.callFunction({
                name: 'leaveMessageToNobodyInGoodsDisplay',
                data: {
                    message: e.detail.message,
                    goods_id: this.data.goodsData._id,
                    toOpenid: this.data.goodsData.ownerWxid
                }
            }).then((res) => {

            });
            // 获取时间
            wx.cloud.callFunction({
                name: 'getTime',
                data: {}
            }).then((res) => {
                //包装数据
                const data = {
                    "commenterOpenid": app.globalData.userData.openid,
                    "message": e.detail.message,
                    "time": res.result.time,
                    "username": app.globalData.userData.username,
                    "identified": app.globalData.userData.identified,
                    "imageUrl": app.globalData.userData.imageUrl,
                    "response": []
                };
                this.commentData.push(data);
                this.setLeaveMessage(this.commentData);
                //留言成功了，清除所有状态信息
                this.clearLeaveMessageStatus();
                this.cancelFocus();
                this.clearInputData();
                this.tapBg();
                this.ableButton();
                this.cancelShowTips();
                //滑动页面到底部
                // this.pageScrollToBottom();
            })
        } else if (this.data.isOneComment) {
            //2.如果是一级评论
            // 包装数据
            // 获取时间
            wx.cloud.callFunction({
                name: 'commentByGoodsDefaultIdAndCommentIndex',
                data: {
                    message: e.detail.message,
                    goods_id: this.data.goodsData._id,
                    index: this.data.oneCommentIndex,
                    toOpenid: this.data.goodsData.comment[this.data.oneCommentIndex].commenterOpenid
                }
            });
            wx.cloud.callFunction({
                name: 'getTime',
                data: {}
            }).then((res) => {
                //包装数据
                const data = {
                    "responderOpenid": app.globalData.userData.openid,
                    "message": e.detail.message,
                    "time": res.result.time,
                    "username": app.globalData.userData.username,
                    "identified": app.globalData.userData.identified,
                    "imageUrl": app.globalData.userData.imageUrl,
                    "secondResponse": []
                };
                this.commentData[this.data.oneCommentIndex].response.push(data);
                this.setLeaveMessage(this.commentData);
                //留言成功了，清除所有状态信息
                this.clearLeaveMessageStatus();
                this.cancelFocus();
                this.ableButton();
                this.clearInputData();
                this.tapBg();

                this.cancelShowTips();

            });
        } else if (this.data.isSecondComment) {
            //3.如果是二级回复
            wx.cloud.callFunction({
                name: 'responseByGoodsDefaultIdAndCommentIndexResponseIndex',
                data: {
                    message: e.detail.message,
                    goods_id: this.data.goodsData._id,
                    index: this.data.oneCommentIndex,
                    secondIndex: this.data.secondCommentIndex,
                    toOpenid: this.data.goodsData.comment[this.data.oneCommentIndex].response[this.data.secondCommentIndex].secondResponse[this.data.thirdCommentIndex].responderOpenid
                }
            });

            //包装数据
            const data = {
                "responderOpenid": app.globalData.userData.openid,
                "toOpenid": this.data.goodsData.comment[this.data.oneCommentIndex].response[this.data.secondCommentIndex].secondResponse[this.data.thirdCommentIndex].responderOpenid,
                "message": e.detail.message,
                "username": app.globalData.userData.username,
                "identified": app.globalData.userData.identified,
                "toUsername": this.data.goodsData.comment[this.data.oneCommentIndex].response[this.data.secondCommentIndex].secondResponse[this.data.thirdCommentIndex].toUsername,
                "imageUrl": this.data.goodsData.comment[this.data.oneCommentIndex].response[this.data.secondCommentIndex].secondResponse[this.data.thirdCommentIndex].imageUrl,
            };
            this.commentData[this.data.oneCommentIndex].response[this.data.secondCommentIndex].secondResponse.push(data);
            this.setLeaveMessage(this.commentData);
            //留言成功了，清除所有状态信息
            this.clearLeaveMessageStatus();
            this.cancelFocus();
            this.ableButton();
            this.clearInputData();
            this.tapBg();
            this.cancelShowTips();

        } else if (this.data.startSecondComment) {
            //4.如果是开启回复
            wx.cloud.callFunction({
                name: 'responseByGoodsDefaultIdAndCommentIndexResponseIndex',
                data: {
                    message: e.detail.message,
                    goods_id: this.data.goodsData._id,
                    index: this.data.oneCommentIndex,
                    secondIndex: this.data.secondCommentIndex,
                    toOpenid: this.data.goodsData.comment[this.data.oneCommentIndex].response[this.data.secondCommentIndex].responderOpenid
                }
            });

            //包装数据
            const data = {
                "responderOpenid": app.globalData.userData.openid,
                "toOpenid": this.data.goodsData.comment[this.data.oneCommentIndex].response[this.data.secondCommentIndex].responderOpenid,
                "message": e.detail.message,
                "username": app.globalData.userData.username,
                "identified": app.globalData.userData.identified,
                "toUsername": this.data.goodsData.comment[this.data.oneCommentIndex].response[this.data.secondCommentIndex].username,
                "imageUrl": this.data.goodsData.comment[this.data.oneCommentIndex].response[this.data.secondCommentIndex].imageUrl,
            };
            this.commentData[this.data.oneCommentIndex].response[this.data.secondCommentIndex].secondResponse.push(data);
            this.setLeaveMessage(this.commentData);
            //留言成功了，清除所有状态信息
            this.clearLeaveMessageStatus();
            this.cancelFocus();
            this.ableButton();
            this.clearInputData();
            this.tapBg();

            this.cancelShowTips();
        }
    },
    //父组件处理子组件要求改变遮罩状态
    parentChangeBg: function (e) {
        this.setData({
            cfBg: e.detail.value
        });
        if (this.data.cfBg) {
        } else {
        }
    },
    //父组件调用id为send-message-bar的清除input方法
    clearInput: function () {
        // console.log(this.selectComponent("#send-message-bar").data);
        this.selectComponent("#send-message-bar").childClearInput();
    },
    //当遮罩被触碰到时
    tapBg: function () {
        this.setData({
            cfBg: false
        });
        this.selectComponent("#send-message-bar").hideEmoji();
    },
    //子组件最左边的按钮按下时触发的事件
    parentLeftIconPassed: function (e) {
        if (e.detail.isDefault) {
            // console.log("    是默认按钮");
            // console.log("添加收藏");
            //添加收藏
            wx.cloud.callFunction({
                name: 'addGoodsToFavorite',
                data: {
                    gid: this.data.goodsData._id
                }
            }).then((res) => {
                // console.log(res);
                wx.showToast({
                    title: '收藏成功',
                    icon: 'success',
                    duration: 1000
                });

                //改变用户的收藏状态记录字段
                //1.全局变量
                let newGlobalUserData = JSON.parse(JSON.stringify(app.globalData.userData));
                newGlobalUserData.favor.push(this.data.goodsData._id);
                app.updateUserData(newGlobalUserData);

                //2.本页面的变量
                this.data.userData = JSON.parse(JSON.stringify(app.globalData.userData));
            });

        } else {
            // console.log("    不是默认按钮");
            // console.log("取消收藏");
            //改变用户的收藏状态记录字段
            //1.全局变量
            let newGlobalUserData = JSON.parse(JSON.stringify(app.globalData.userData));
            let newFavorData = [];
            // console.log("本商品id");
            // console.log(this.data.goodsData._id);
            for (let i = 0; i < newGlobalUserData.favor.length; i++) {
                // console.log("循环")
                if (newGlobalUserData.favor[i] !== this.data.goodsData._id) {
                    newFavorData.push(newGlobalUserData.favor[i]);
                }
            }
            // console.log("全局变量为")
            // console.log(app.globalData.userData);
            newGlobalUserData.favor = newFavorData;
            app.updateUserData(newGlobalUserData);
            // console.log("修改全局变量为")
            // console.log(app.globalData.userData);
            //2.本页面的变量
            this.data.userData = JSON.parse(JSON.stringify(app.globalData.userData));
            wx.cloud.callFunction({
                name: 'removeGoodsFromFavorite',
                data: {
                    gid: this.data.goodsData._id
                }
            }).then((res) => {
                // console.log(res);
            });
        }

        // console.log("父：切换最左边按钮样式")
        this.parentChangeLeftIcon();
    },

    //修改按钮状态
    parentChangeLeftIcon: function () {
        this.selectComponent("#send-message-bar").childChangeLeftIcon();
    },

    //聚焦于子组件上
    parentFocusInput: function () {
        // console.log("父：调用子组件函数设置聚焦");
        this.selectComponent("#send-message-bar").setFocus();
    },

    //子组件的隐藏左边提示被触发
    parentHideLeftTips: function () {
        // console.log("父：子组件左边提示被隐藏");
        this.clearLeaveMessageStatus();
    },

    //显示子组件左边提示
    parentShowLeftTips: function (tips) {
        this.selectComponent("#send-message-bar").childShowLeftTips(tips);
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
            await that.initDataOnLaunch();
        }


        //一。查询商品数据
        // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!const targetId = option._id;
        //测试商品1
        // const targetId = '7498b5fe5f5b4348015bf0a12953dcfc'
        //测试商品二
        // const targetId = '65825b355f5b4b0a0122df6d6ac2f4ac'
        const targetId = option._id;
        //  console.log("targetId");
        // console.log(targetId);
        await wx.cloud.callFunction({
            name: 'getProcessedGoodsDataByDefaultGoodsId',
            data: {
                _id: targetId
            }
        }).then((res) => {
            //商品数据查询完毕
            // console.log("getProcessedGoodsDataByDefaultGoodsId获取到数据", res)
            that.data.goodsData = res.result;

            //如果找不到指定的商品的话，显示404页面
            if (that.data.goodsData === null) {
                wx.redirectTo({
                    url: "/pages/goods404/goods404"
                });
                return;
            }

            //檢查是否是售主
            if (that.data.goodsData.ownerWxid === app.globalData.userData.openid) {
                this.setData({
                    isAuthorize: true
                });
            }

            that.data.swiperList = res.result.picturesUrl
            //二。查询商品留言被加工后的数据
            that.commentData = res.result.comment;
            that.initLeaveMessage(that.commentData);

            //检测用户是否已经收藏
            that.checkUserAddFavoriteAndChangeChildStatus();
            //隐藏加载框
            that.hideLoadingModal();
        }).then(() => {
            //如果没有图片，隐藏图片
            if (that.data.swiperList.length === 0) {
                that.hidePhotoDisplay();
            }
            //查看当前用户是否是售主
            if (that.data.userData === that.data.goodsData.ownerWxid) {
                //如果是的话
                // console.log("当前用户是售主");
                that.data.ownerUserData = that.data.userData;
                that.setData({
                    ownerUserData: that.data.userData
                });
            } else {
                //如果不是的话，通过云函数进行数据
                // console.log("如果不是的话，通过云函数进行数据");
                let targetData = [];
                // console.log(that.data.goodsData.ownerWxid);
                targetData.push(that.data.goodsData.ownerWxid);
                // console.log("要发送的数组是");
                // console.log(targetData);
                wx.cloud.callFunction({
                    name: 'getUserDataByArray',
                    data: {
                        arrayData: targetData
                    }
                }).then((res) => {
                    // console.log("resssssss");
                    // console.log(res);
                    //如果找不到数据，说明用户不存在数据库中
                    if(res.result.targetUserData.data.length === 0) {
                        this.data.processedLastLoginTime = '未知'
                        this.setData({
                            processedLastLoginTime: this.data.processedLastLoginTime
                        });
                        return;
                    }

                    that.data.ownerUserData = res.result.targetUserData.data[0];
                    that.setData({
                        ownerUserData: that.data.ownerUserData
                    });
                    let tempTime = that.data.ownerUserData.lastLoginTime;
                    tempTime = tempTime.substring(0, that.data.ownerUserData.lastLoginTime.length - 8);
                    if(!this.data.processedLastLoginTime) {
                        this.data.processedLastLoginTime = '未知'
                    }
                    this.setData({
                        processedLastLoginTime: this.data.processedLastLoginTime
                    })
                });
            }
        });
    },

    //initDataOnLaunch
    async initDataOnLaunch() {
        this.data.userData = app.globalData.userData;
        //检查用户是否已经收藏了商品
        this.checkUserAddFavoriteAndChangeChildStatus();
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
    setLeaveMessage(data) {
        this.selectComponent("#leave-message-box").childSetComment(data)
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
    initLeaveMessage(data) {
        //进行初始化
        this.selectComponent("#leave-message-box").childInitComment(data)
    },
    //清除留言状态,即将留言记录对象的数据全部恢复默认,一般在留言、回复之后调用
    clearLeaveMessageStatus() {
        //     //  1.记录是否是普通的留言，不带有任何恢复
        //     isDefaultComment: true,
        //     //  2.记录是否是一级评论,和对应的是那一条留言（记录在commentData中）
        //     isOneComment: false,
        //     oneCommentIndex: -1,
        //     //  3.记录是否是二级恢复
        //     isSecondComment: false,
        //     secondCommentIndex: -1,
        this.data.isDefaultComment = true;
        this.data.isOneComment = false;
        this.data.oneCommentIndex = -1;
        this.data.isSecondComment = false;
        this.data.secondCommentIndex = -1;
        this.data.thirdCommentIndex = -1;
        this.data.startSecondComment = false;
        this.setData({
            isDefaultComment: true,
            isOneComment: false,
            oneCommentIndex: -1,
            isSecondComment: false,
            secondCommentIndex: -1,
            thirdCommentIndex: -1,
            startSecondComment: false,
        });
    },
    //按到第一层留言，触发父函数处理
    parentOneComment(data) {
        //设置当前留言状态即可
        this.data.isDefaultComment = false;
        this.data.isOneComment = true;
        this.data.oneCommentIndex = data.detail.index;
        this.data.isSecondComment = false;
        this.data.secondCommentIndex = -1;
        this.data.thirdCommentIndex = -1;
        this.data.startSecondComment = false;
        // console.log("第一层留言测试");
        let name = this.data.goodsData.comment[data.detail.index].username;
        this.parentShowLeftTips("评论" + name);
    },
    //按到第二层回复，触发父函数处理
    parentSecondComment(data) {
        // console.log("父二级评论处理函数", data.detail);
        //设置当前留言状态即可
        this.data.isDefaultComment = false;
        this.data.isOneComment = false;
        this.data.oneCommentIndex = data.detail.index;
        this.data.isSecondComment = true;
        this.data.secondCommentIndex = data.detail.secondIndex;
        this.data.thirdCommentIndex = data.detail.thirdIndex;
        this.data.startSecondComment = false;
        let name = this.data.goodsData.comment[data.detail.index].response[data.detail.secondIndex].secondResponse[data.detail.thirdIndex].username;
        this.parentShowLeftTips("回复" + name);
    },
    // 开启一个回复
    parentStartSecondComment(data) {
        //设置当前留言状态即可
        this.data.isDefaultComment = false;
        this.data.isOneComment = false;
        this.data.oneCommentIndex = data.detail.index;
        this.data.isSecondComment = false;
        this.data.secondCommentIndex = data.detail.secondIndex;
        this.data.thirdCommentIndex = -1;
        this.data.startSecondComment = true;
        let name = this.data.goodsData.comment[data.detail.index].response[data.detail.secondIndex].username;
        this.parentShowLeftTips("回复" + name);
    },
    //清除子组件的输入数据
    clearInputData() {
        this.selectComponent("#send-message-bar").childClearInputData();
    },
    //取消子组件的聚焦状态
    cancelFocus() {
        this.selectComponent("#send-message-bar").cancelFocus();
    },
    //取消显示tips
    cancelShowTips() {
        // this.selectComponent('#send-message-bar').hideLeftTips();
    },
    //禁用发送按钮
    disableButton() {
        // console.log("disable");
        this.selectComponent('#send-message-bar').childDisableButton();
    },
    //启用发送按钮
    ableButton() {
        this.selectComponent('#send-message-bar').childAbleButton();
    },
    //检查用户是否已经收藏并改变子组件的收藏状态
    checkUserAddFavoriteAndChangeChildStatus() {
        // console.log("检查用户是否已经收藏");
        // console.log("用户userData");
        // console.log(this.data.userData);
        // console.log("当前goodsData");
        // console.log(this.data.goodsData);
        const favorData = this.data.userData.favor;
        for (let i = 0; i < favorData.length; i++) {
            if (favorData[i] === this.data.goodsData._id) {
                //改变子组件收藏图标的状态
                // console.log("用户已经收藏，改变图标的状态");
                this.selectComponent("#send-message-bar").childChangeLeftIconToNotDefault();
                break;
            }
        }
    },
    // // 获取容器高度，使页面滚动到容器底部
    // pageScrollToBottom: function() {
    //     var that = this;
    //     var height = wx.getSystemInfoSync().windowHeight;
    //     wx.createSelectorQuery().select('#page').boundingClientRect(function(rect) {
    //         if (rect){
    //             that.setData({
    //                 windowHeight: height,
    //                 scrollTop: rect.height
    //             });
    //         }
    //     }).exec();
    // },

    //点击分享
    onShareAppMessage: function () {
        let tmpTitle = this.data.goodsData.title
        let tmpImageUrl = this.data.goodsData.picturesUrl[0]
        return {
            title: tmpTitle,
            //path: '/pages/pregnantClass/detail/index?id='+id,    //分享的页面所需要的id
            imageUrl: tmpImageUrl   //分享界面的图片
        }
    },


    goToChat() {
        this.hideModal();
        let tmp = {
            ownerWxid: this.data.goodsData.ownerWxid
        }
        let goodsData = JSON.stringify(tmp);
        wx.navigateTo({
            url: '../../pages/chatting/index?goodsData=' + goodsData
        });
        this.hideModal();
    },

    //聊天按钮被点下时
    parentChatButtonTap() {
        // console.log("父，按钮被点下");
    },

    //隐藏开启聊天按钮函数
    hideChatButton() {
        // console.log("隐藏按钮");
        this.selectComponent('#top-message-bar').hideButton();
    },

    //开启模块框1
    showModal1() {
        this.setData({
            modalName: 'modal1'
        });
    },

    //开启模态框2
    showModal2() {
        this.setData({
            modalName: 'modal2'
        });
    },
    //{
    // 模态框1处理部分
    //隐藏所有的模态框
    hideModal() {
        this.setData({
            modalName: ''
        })
    },

    //我想要按钮被按下
    iWantIt() {
        this.showModal1();
    },

    createOrder() {
        let goodsData = JSON.stringify(this.data.goodsData);
        wx.navigateTo({
            url: '/pages/order/order?goodsData=' + goodsData
        });
        this.hideModal();
    },

    //点击订阅消息按钮
    orderNotice() {
        this.hideModal();
        let tmplIds = 'kCAVFpTBTw6B2r2dm8Hx6JEDr1jGOD5meJqOIhLR8ew'
        wx.requestSubscribeMessage({
            tmplIds: [tmplIds],
            success(res) {
                if (res[tmplIds] === 'accept') {
                    wx.showToast({
                        title: '成功',
                        icon: 'success',
                        duration: 2000
                    });
                } else {
                    // console.log("用户拒绝了订阅");
                }
            }
        });
    }
})
