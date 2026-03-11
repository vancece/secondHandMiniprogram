## 引用
```json
{
  "usingComponents": {
    "modal-loading": "/components/modal-loading-show-in-first-time/modal-loading"
  }
}

```

## wxml加入
```html
<modal-loading id="modal-loading"></modal-loading>

```

## js加入
```javascript
    //显示loading-modal
    showLoadingModal() {
        this.selectComponent("#modal-loading").showLoadingModal();
    },
    //隐藏loading-modal
    hideLoadingModal() {
        this.selectComponent("#modal-loading").hideLoadingModal();
    }
```
