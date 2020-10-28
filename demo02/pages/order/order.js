// pages/order/order.js
const app = getApp();
Page({

    /**
     * 页面的初始数据
     */
    data: {
        //商品数据
        goodsData: {},
        //表单数据内容
        // {
        startDate: '2020-10-23',    //日期选择的开始日期
        endDate: '2020-11-23',      //日期选择的结束日期

        startTime: '00:00',         //时间选择开始范围
        endTime: '23:59',           //时间选择的结束范围

        buttonIsDisable: false,
        isShowLoading: false,


        //表单绑定数据
        name: '',           //名字
        wechatName: '',     //微信号
        telephone: '',      //手机号
        date: '2020-10-23', //期望日期
        time: '00:00',      //期望时间
        address: '',        //期望收货地址
        leaveMessage: '',   //留言信息
        // }

        //模态框数据
        // {
        modalName: '',      //模态框名字
        modalContent: '',   //模态框提示
        modalTitle: '',     //模态框标题
        // }
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: async function (options) {
        //初始化商品数据
        this.data.goodsData = JSON.parse(options.goodsData);
        this.setData({
            goodsData: this.data.goodsData
        });
        const getTimeStamp = require("../../moudles/time/getTimeStamp/getTimeStamp.js")
        let timeObject = await getTimeStamp.getFormatTimeObject();
        //30天的時間毫秒數
        let in30DayMileSecond = 2592000000;
        let futureTimeStamp = Number(timeObject.timestamp) + in30DayMileSecond;
        let futureTimeObject = getTimeStamp.getTimeObjectByUnixTimestamp(futureTimeStamp);
        this.setData({
            date: timeObject.Y + '-' + timeObject.M + '-' + timeObject.D,
            time: timeObject.h + ':' + timeObject.m,
            startDate: timeObject.Y + '-' + timeObject.M + '-' + timeObject.D,
            startTime: '00:00',
            endTime: '23:59',
            endDate: futureTimeObject.Y + '-' + futureTimeObject.M + '-' + futureTimeObject.D,
        });
    },

    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {

    },

    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {

    },

    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide: function () {

    },

    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload: function () {

    },

    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {

    },

    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {

    },

    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {

    },

    //表单数据内容
    // {
    /*
    input数据更新到逻辑
    要调用这个函数必须设置data-input-{{要改变的变量的值}}
    */
    inputChange(e) {
        let targetName = e.target.dataset.inputName;
        if (!targetName) {
            console.warn("调用inputChange失败，没有设置data-input-xxx");
            return;
        }

        this.setData({
            [targetName]: e.detail.value
        });
    },

    //表单验证，返回bool代表是否通过检查
    async formCheck() {
        //1.检查name
        if (this.data.name === '') {
            this.showModal('modal1', '提示', '名字为空');
            return false;
        }

        //2.检查微信号和手机号码wechatName telephone，两项必填一项
        if (this.data.wechatName === '' && this.data.telephone === '') {
            this.showModal('modal1', '提示', '为了卖家联系你，微信号和手机号码必填一项哦~');
            return false;
        } else if (this.data.telephone !== '') {
            //验证手机号码
            const Req = require("../../moudles/req/req.js")
            if (!Req.isTelephone(this.data.telephone)) {
                this.showModal('modal1', '提示', '请校验手机号码的格式是否正确');
                return false;
            }
        }

        //3.检查日期实践是否是当前以后时间

        //4.检查收货地址
        if (this.data.address === '') {
            this.showModal('modal1', '提示', '期望收货地址不能为空');
            return false;
        }

        //5.所有语句拼合起来，进行语义敏感分析
        /*
            name: '',           //名字
            wechatName: '',     //微信号
            telephone: '',      //手机号
            date: '2020-10-23', //期望日期
            time: '00:00',      //期望时间
            address: '',        //期望收货地址
            leaveMessage: '',   //留言信息
            */
        let tempSequence = this.data.name + this.data.wechatName + this.data.address + this.data.leaveMessage;
        const evilTextCheck = require("../../moudles/evilTextCheck/evilTextCheck.js");
        let result = await evilTextCheck.evilTextCheck(tempSequence);
        if (!result.result) {
            this.showModal('modal1', '提示', '含有敏感信息：' + result.evilWord);
            return false;
        }

        return true;
    },

    //点击了提交按钮
    async submit() {
        //1.预处理
        this.setData({
            buttonIsDisable: true,
            isShowLoading: true,
        });
        let checkResult = await this.formCheck();
        if (!checkResult) {
            this.setData({
                buttonIsDisable: false,
                isShowLoading: false,
            });
            return;
        }

        //2.进行数据的上传
        const databaseOrderAdd = require("../../moudles/database/order/add.js");
        // name: '',           //名字
        //     wechatName: '',     //微信号
        //     telephone: '',      //手机号
        //     date: '2020-10-23', //期望日期
        //     time: '00:00',      //期望时间
        //     address: '',        //期望收货地址
        //     leaveMessage: '',   //留言信息
        let addResult = await databaseOrderAdd.add(app.globalData.userData.openid, this.data.goodsData._id, this.data.goodsData.ownerWxid, this.data.name, this.data.wechatName, this.data.telephone,
            this.data.leaveMessage, 'goods', this.data.address, this.data.date, this.data.time, this.data.goodsData.title);

        //  如果上传失败的话
        if (addResult.status !== 'ok') {
            this.showModal('modal1', '错误', addResult.errMsg);
            this.setData({
                buttonIsDisable: false,
                isShowLoading: false,
            });
            return;
        }

        //3.收尾工作
        this.setData({
            buttonIsDisable: true,
            isShowLoading: false,
        });
        wx.showToast({
            title: '提交成功',
            icon: 'success',
            duration: 2000
        });

        //倒数2秒跳转页面
        setTimeout(() => {
            this.success();
        }, 2000);
    },
    // }

    //模态框
    // {
    showModal(modalName, title, content) {
        this.setData({
            modalName: modalName,
            modalContent: content,
            modalTitle: title,
        });
    },

    hideModal() {
        this.setData({
            modalName: ''
        });
    },
    // }

    //如果订单提交成功
    success() {
        wx.redirectTo({
            url: "/pages/user/user-my-order/user-my-order"
        });
        console.log("消息订阅");
        this.subscribeSend();
    },

    // //消息订阅
    subscribeSend(){
        wx.cloud.callFunction({
            name: 'loadMessage',
            data: {
                status: 3,
                toUser: this.data.goodsData.ownerWxid,
                thing1: this.data.goodsData.title,
                thing2: this.data.wechatName,
                thing3: this.data.address,
                time4: this.data.date + " " + this.data.time,
                thing5: this.data.leaveMessage
            }
        }).then();

    },
})
