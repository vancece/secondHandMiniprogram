#引用
```json
"usingComponents": {
    "modal-dialog-to-get-user-information": "/components/modal-dialog-to-get-user-information/modal-dialog-to-get-user-information"
  }
```

#在引用的wxml加入
```html
<modal-dialog-to-get-user-information modal-title="申请授权"
                                      content="小程序想要申请获取您的个人信息，包括昵称，头像等"
                                      confirm-value="朕同意了"
                                      cancel-value="残忍拒绝~" id="get-user-information-modal"
                                      bind:modalParentCloseClick="modalParentCloseClick"
                                      bind:modalParentConfirmClick="modalParentConfirmClick"
                                      bind:modalParentCancelClick="modalParentCancelClick"
                                      bind:modalParentApplySuccess="modalParentApplySuccess"
                                      bind:modalParentApplyFail="modalParentApplyFail">
</modal-dialog-to-get-user-information>

```

#在引用的js加入函数
```javascript
 // !!显示模态框
    // this.selectComponent("get-user-information-modal").showModal();
    // !!隐藏模态框
    // this.selectComponent("get-user-information-modal").hideModal();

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
```


## js显示模态框的方法
```javascript
 // !!显示模态框
    this.selectComponent("#get-user-information-modal").showModal();
```

## js隐藏模态框的方法
```javascript
// !!隐藏模态框
    this.selectComponent("#get-user-information-modal").hideModal();
```
