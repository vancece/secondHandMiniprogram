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
        //留言数据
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
        startSecondComment: false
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
        //1.如果是留言
        const that = this;
        if (this.data.isDefaultComment) {
            //包装传送数据

            wx.cloud.callFunction({
                name: 'leaveMessageToNobodyInGoodsDisplay',
                data: {
                    message: e.detail.message,
                    goods_id: this.data.goodsData._id
                }
            }).then((res) => {
                console.log('leaveMessageToNobodyInGoodsDisplay返回');
                console.log(res);
            })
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
                    index: this.data.oneCommentIndex
                }
            })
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
            })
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
            })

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
            })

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
    //子组件的隐藏左边提示被触发
    parentHideLeftTips: function () {
        console.log("父：子组件左边提示被隐藏");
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
        const targetId = '65825b355f411d0b001af80136bec092'
        // const targetId = option._id;
        await wx.cloud.callFunction({
            name: 'getProcessedGoodsDataByDefaultGoodsId',
            data: {
                _id: targetId
            }
        }).then((res) => {
            console.log("getProcessedGoodsDataByDefaultGoodsId获取到数据", res)
            that.data.goodsData = res.result;
            that.data.swiperList = res.result.picturesUrl
            //二。查询商品留言被加工后的数据
            that.commentData = res.result.comment;
            that.initLeaveMessage(that.commentData)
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
    },
    //按到第一层留言，触发父函数处理
    parentOneComment(data) {
        console.log("父一级评论处理函数", data.detail.index);
        //设置当前留言状态即可
        this.data.isDefaultComment = false;
        this.data.isOneComment = true;
        this.data.oneCommentIndex = data.detail.index;
        this.data.isSecondComment = false;
        this.data.secondCommentIndex = -1;
        this.data.thirdCommentIndex = -1;
        this.data.startSecondComment = false;
        let name = this.data.goodsData.comment[data.detail.index].username;
        this.parentShowLeftTips("评论" + name);
    },
    //按到第二层回复，触发父函数处理
    parentSecondComment(data) {
        console.log("父二级评论处理函数", data.detail);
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
        console.log(data);
        console.log(data.detail.index);
        console.log(data.detail.secondIndex);
        let name = this.data.goodsData.comment[data.detail.index].response[data.detail.secondIndex].username;
        this.parentShowLeftTips("回复" + name);
    }
})
