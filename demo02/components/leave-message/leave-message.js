const app = getApp();
Component({
    properties: {},
    data: {
        //记录用户的OpenId,用来比对雇主
        openId: '',
        isCard: true,
        //评论数据
        commentData: [],
    },
    methods: {
        //1.初始化留言信息
        childInitComment(data) {
            this.data.commentData = data;
            this.setData({
                commentData: this.data.commentData
            })
        },
        //2.改变commentData,改变留言信息
        childSetComment(newCommentData) {
            // console.log(this.data);
            this.data.commentData = newCommentData;
            // console.log(this.data.commentData);
            this.setData({
                commentData: this.data.commentData
            })
        },
        //3.如果留言板的一级评论按钮被按下
        oneComment(event) {
            // console.log("一级评论被按下");
            this.triggerEvent('parentOneComment', {index: event.currentTarget.dataset.index});
        },
        //4.如果留言板的二级评论按钮被按下
        secondComment(event) {
            this.triggerEvent('parentSecondComment', {
                index: event.currentTarget.dataset.firstIndex,
                secondIndex: event.currentTarget.dataset.secondIndex,
                thirdIndex: event.currentTarget.dataset.thirdIndex
            })
        },
        //5.开始一个回复
        startSecondComment(event) {
            this.triggerEvent('parentStartSecondComment', {
                index: event.currentTarget.dataset.index,
                secondIndex: event.currentTarget.dataset.secondIndex
            })
        }
    },
    options: {
        styleIsolation: "apply-shared"
    },
    lifetimes: {
        attached() {
            //记录用户的OpenId,用来比对雇主
            this.data.openId = app.globalData.userData.openid;
            // console.log("子组件记录id", this.data.openId);
        }
    }
});
