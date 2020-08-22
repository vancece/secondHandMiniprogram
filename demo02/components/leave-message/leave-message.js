const app = getApp();
Component({
    properties: {},
    data: {
        //记录用户的OpenId,用来比对雇主
        openId: '',
        isCard: true,
        //评论数据
        commentData: [],
        //评论者数据
        commenterData: {}
    },
    methods: {
        //1.初始化留言信息
        childInitComment(data) {
            this.commentData = data;
            this.setData({
                commentData: this.commentData
            })
        },
        //1.增加一条留言,由于留言的一定是自己，所以所有的头像，昵称由globalData获得即可
        childPushComment(data) {
            this.data.commentData.push(data)
            console.log(this.data.commentData);
            this.setData({
                commentData: this.data.commentData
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
            console.log("子组件记录id", this.data.openId);
        }
    }
});
