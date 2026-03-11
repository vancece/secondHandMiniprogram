Component({
    options: {
        styleIsolation: "apply-shared"
    },
    properties: {
        modalTitle: {type: String, value: "标题"},
        confirmValue: {type: String, value: "确定"},
        cancelValue: {type: String, value: "取消"},
        content: {type: String, value: "内容"},
    },
    data: {
        show: false
    },
    methods: {
        // 显示模态框
        showModal() {
            this.setData({
                show: true
            })
        },
        // 隐藏模态框
        hideModal() {
            this.setData({
                show: false
            })
        },
        //被点击关闭
        closeClick() {
            this.hideModal();
            this.triggerEvent('modalParentCloseClick', {});
        },
        //点击了确认
        confirmClick() {
            this.hideModal();
            this.triggerEvent('modalParentConfirmClick', {});
        },
        //点击了取消
        cancelClick() {
            this.hideModal();
            this.triggerEvent('modalParentCancelClick', {});
        },
        //用户完成了授权（包括同意或拒绝）
        applyCompleted(e) {
            if(e.detail.errMsg === "getUserInfo:ok") {
                this.triggerEvent('modalParentApplySuccess', {});
            } else {
                this.triggerEvent('modalParentApplyFail',{});
            }
        }
    }
});
