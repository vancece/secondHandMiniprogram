// pages/user/user-new-comment/user-new-comment.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
        newCommentNoticeData: [],
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        this.initCommentData();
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

    //等待加载模态框
    //显示loading-modal
    showLoadingModal() {
        this.selectComponent("#modal-loading").showLoadingModal();
    },

    //隐藏loading-modal
    hideLoadingModal() {
        this.selectComponent("#modal-loading").hideLoadingModal();
    },

    // ListTouch触摸开始
    ListTouchStart(e) {
        this.setData({
            ListTouchStart: e.touches[0].pageX
        })
    },

    // ListTouch计算方向
    ListTouchMove(e) {
        this.setData({
            ListTouchDirection: e.touches[0].pageX - this.data.ListTouchStart > 0 ? 'right' : 'left'
        })
    },

    // ListTouch计算滚动
    ListTouchEnd(e) {
        if (this.data.ListTouchDirection == 'left') {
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

    //初始化数据
    initCommentData() {
        let that = this;
        console.log("进行数据获取");
        wx.cloud.callFunction({
            name: 'userGetProcessedNewCommentNotice',
            data: {}
        }).then((res) => {
            console.log("初始化数据访问的结果是");
            console.log(res.result.newCommentNoticeData);

            //进行数组的倒置
            let reserveArray = [];
            let arrayLength = res.result.newCommentNoticeData.length;
            let k = 0;
            for (let i = arrayLength - 1; i >= 0; i--) {
                console.log("循环")
                reserveArray.push(res.result.newCommentNoticeData[i]);
                //处理日期
                reserveArray[k].time = reserveArray[k].time.slice(reserveArray[k].time.indexOf('年') + 1, reserveArray[k].time.indexOf('日') + 1);
                ++k;
            }
            this.setData({
                newCommentNoticeData: res.result.newCommentNoticeData
            });
            that.hideLoadingModal();
        });
    },

    //跳转到
    navigateTo(e) {
        wx.navigateTo({
            url: e.currentTarget.dataset.src
        });
    }
})
