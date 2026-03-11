// pages/user/user-my-order/order-detail/order-detail.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
        //控制按钮
        // {
        buttonIsDisable: false,
        isLoading: false,
        isFinished: false,
        // }
        orderData: {},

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
        const get = require("../../../../moudles/database/order/get.js");
        let result = await get.getOrderById(options.orderId);
        // console.log("result");
        // console.log(result);

        if (result.status !== 'ok') {
            wx.showToast({
                title: '失败：' + result.errMsg,
                icon: 'none',
                duration: 2000
            });
            return;
        }

        this.data.orderData = result.content;
        this.setData({
            orderData: this.data.orderData
        });

        //如果状态为已交易2的话，那么隐鲹已经交易按钮
        if (this.data.orderData.status === 1) {
            this.setData({
                isFinished: true,
                buttonIsDisable: false,
                isLoading: false,
            });
        }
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

    // 设置状态为已交易
    async changeOrderStatus(e) {
        this.hideModal();
        this.setData({
            buttonIsDisable: true,
            isLoading: true,
        });
        const operation = require("../../../../moudles/database/order/changeStatus.js");
        let result = await operation.changeStatus(e.currentTarget.dataset.thingId, e.currentTarget.dataset.status)
        if (result.status === 'ok') {
            wx.showToast({
                title: '成功',
                icon: 'success',
                duration: 2000
            });
            //如果状态为已交易1的话，那么禁用已交易按钮
            this.data.orderData.status = 1;
            this.setData({
                buttonIsDisable: true,
                isLoading: false,
                orderData: this.data.orderData
            });
            return;
        } else {
            wx.showToast({
                title: '失败',
                icon: 'none',
                duration: 2000
            })
        }

        this.setData({
            buttonIsDisable: false,
            isLoading: false,
        });
    },

    //设置状态为已交易，同时设置商品状态为已售出
    async downloadGoods(e) {
        this.hideModal();
        //1.设置状态为已交易
        // this.setData({
        //     buttonIsDisable: true,
        //     isLoading: true,
        // });
        // const operation = require("../../../../moudles/database/order/changeStatus.js");
        // let result = await operation.changeStatus(e.currentTarget.dataset.thingId, e.currentTarget.dataset.status);
        //
        // if (result.status !== 'ok') {
        //     wx.showToast({
        //         title: '失败',
        //         icon: 'none',
        //         duration: 2000
        //     });
        //     this.setData({
        //         buttonIsDisable: false,
        //         isLoading: false,
        //     });
        //     return;
        // }
        // //如果状态为已交易1的话，那么禁用已交易按钮
        // this.data.orderData.status = 1;
        // this.setData({
        //     buttonIsDisable: true,
        //     isLoading: false,
        //     orderData: this.data.orderData
        // });

        //2.设置商品状态为已售出
        const goods = require("../../../../moudles/database/goods/changeStatus.js")
        let result = await goods.changeStatusByGoodsId(e.currentTarget.dataset.goodsId, 2);
        await this.changeOrderStatus(e);
        // console.log(result);
    },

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

    //按钮点击触发世间
    showModal2() {
        this.showModal('modal2', '交易设置', '如果商品有多件或者交易失败，可以设置不下架商品哦~');
    }
})
