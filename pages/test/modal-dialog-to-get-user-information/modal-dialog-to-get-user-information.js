Page({
    data: {},
    onLoad: function (options) {
    },
    onReady() {
        this.selectComponent("#get-user-information-modal").showModal();
    },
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
        console.log("用户成功授权");
    },
    //用户拒绝授权
    modalParentApplyFail() {
        console.log("用户拒绝授权");
    },
});
