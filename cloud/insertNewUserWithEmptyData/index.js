// * @FileName: index
// * @FilePath: I:\WeiXin\ershougou\demo02\cloud\insertNewUserWithEmptyData\index.js
// * @Author: vancece
// * @Email: vancece@outlook.com
// * @CreatedTime: 2020/8/20 18:29
// * @LastChangeTime: 18:29
// * @Declaration: 插入新user数据,'值默认

// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext();
    const db = cloud.database();
    //确认数据库没有存在该用户
    var exit = false;
    try {
        const result = await db
            .collection('user')
            .where({
                openid: wxContext.OPENID
            })
            .limit(1)
            .count();

        exit = Boolean(result.total);
    } catch (e) {
        console.error(e);
    }

    if (exit) {
        // console.log('用户在数据库中');
        return {
            errMessage: '用户已经在数据库中'
        }
    }
    //1.设置默认图片头像url
    const defaultImageUrl = 'https://ossweb-img.qq.com/images/lol/web201310/skin/big10004.jpg';
    //2.默认用户名
    const firstNameData = ['快乐', '年轻', '聪明', '雪白', '固定', '平等', '优秀', '慌张', '博学', '高兴', '幸福', '清楚', '明确', '结实', '具体', '伟大 ', '勇敢 ', '坚强 ', '温柔', '平淡', ' 简单', '固执', '醒目', '傲慢', '倔强', '脆弱', '乐观。爽朗', '豪放', '开朗。爱笑', '娇柔', '友好。活泼', '昂贵', '孤独', '好动', '愉快', '热情', '可亲', '健谈', '轻松', '机敏', '外向', '兴奋。强烈', '率直', '语言', '行动', '善良', '文雅', '整洁', '内向', '沉静', '稳重', '顺从', '温和', '老实', '沉著', '和平', '体贴', '忠诚', '知足', '果断', '善变', '忠心', '独立', '不凡', '悠然', '从容', '迷人', '淡定', '海涵。洋气', '高雅', '风度', '随和', '王者', '潇洒', '宽容'];
    const secondNameData = ['孔融 ', '李白', '杜甫', ' 白居易', '刘禹锡', '李商隐', '杜牧', '李贺', '张九龄', '王之涣', '王勃', '皇甫松', '李珣', '李煜', '高适', '王维', '刘长卿', '韩愈', '柳宗元', '顾况', '李益', '范仲淹', ' 欧阳修', '陆游', '辛弃疾', '陶渊明', '柳宗元', '司马迁', '', '孙子', '庄子', '荀子', '老子', '韩非', '司马相如', '黄帝', '武则天', '秦始皇，刘邦，刘桓，刘启，李世民', '李渊', '赵匡胤', '铁木真', '朱元璋', '康熙', '乾隆', '李煜', '成吉思汗'];
    const firstRandomIndex = parseInt(Math.random() * (firstNameData.length), 10);
    const secondRandomIndex = parseInt(Math.random() * (secondNameData.length), 10);
    const name = firstNameData[firstRandomIndex] + '的' + secondNameData[secondRandomIndex];
    // console.log("生成的名字为", name);
    //3.获取当前时间
    const n = Date.now() + 8 * 3600000;
    const date = new Date(n);
    // const Y = date.getFullYear() + '年';
    // const M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '月';
    // const D = date.getDate() < 10 ? '0' + date.getDate() : date.getDate() + '日';
    const h = date.getHours() < 10 ? '0' + date.getHours() + ':' : date.getHours() + ':';
    const m = date.getMinutes() < 10 ? '0' + date.getMinutes() + ':' : date.getMinutes() + ':';
    const s = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds();
    const Y = date.getFullYear() + '年';
    const M = (date.getMonth() + 1) + '月';
    const D = date.getDate() + '日';
    // const h = date.getHours() + ':';
    // const m = date.getMinutes() + ':';
    // const s = date.getSeconds();
    // console.log("当前时间", (Y + M + D + " " + h + m + s));
    // const unionid = cloud.getWXContext().UNIONID;

    await db.collection('footPrint')
        .add({
            data: {
                openid:wxContext.OPENID,
                footPrints:[]
            }
        });

    var fallbackData = await db.collection('user')
        .add({
            data: {
                openid: wxContext.OPENID,
                username: name,
                imageUrl: defaultImageUrl,
                telephone: "",
                schoolName: "",
                identified: false,
                campus: "",
                campusNumber: "",
                major: "",
                class: "",
                admissionDate: "",
                dateOfGraduationAdmission: "",
                integral: 20,
                favor: [],
                gid: [],
                discussionId: [],
                gender: 0,
                unionid: "",
                lastLoginTime: (Y + M + D + " " + h + m + s),
                isAuthorize: false,
                country: "",
                province: "",
                city: "",
                zipCode: 0,
                commentNotice: []
            }
        });
            return {
                errMessage: 'ok',
                userData: fallbackData
            }
}
