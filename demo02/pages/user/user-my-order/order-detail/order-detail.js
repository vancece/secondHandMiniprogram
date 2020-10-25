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
        // }
        orderData: {},
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        this.data.orderData = JSON.parse(options.orderData);
        this.setData({
            orderData: this.data.orderData
        });

        //如果状态为已交易2的话，那么禁用已交易按钮
        if (this.data.orderData.status === 1) {
            this.setData({
                buttonIsDisable: true,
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
    async changeStatus(e) {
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
    }
})
