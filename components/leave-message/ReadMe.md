##给父组件的接口
### 1.新增一则留言信息
```javascript
        childPushComment(data)
```
data是这样的格式
```json
{
      "commenterOpenid": "o78Ah5db2_rU17LsTYArtsmMocf8",
      "message": "大爷在这儿",
      "time": "2020年8月17日14点52分",
      "username": "大爷",
      "identified": true,
      "imageUrl": "https://thirdwx.qlogo.cn/mmopen/vi_32/VCibicCsgOTabsCvClDsvkvhqpl9Cgt8aic2xYJxZEibSUmID8WzMEXAucReRddgBon7LCp2eiaf6iad8NMt6XRBM5oA/132",
      "response": [
        {
          "responderOpenid": "o78Ah5ev393S0TztSYjY11HUYVpM",
          "imageUrl": "https://thirdwx.qlogo.cn/mmopen/vi_32/DYAIOgq83epw08kkxQNnbELpp2PySBIplwt2hiaYSBQLZ7BmfApPVteUQsCpYsQsf8K1lSPiaH7Ew8qaicibgiaicp0g/132",
          "message": "爸爸好",
          "time": "2020年8月17日14点52分",
          "username": "儿子",
          "identified": true,
          "secondResponse": [
            {
              "responderOpenid": "o78Ah5db2_rU17LsTYArtsmMocf8",
              "toOpenid": "o78Ah5ev393S0TztSYjY11HUYVpM",
              "message": "不 我是你大爷",
              "username": "大爷"
            }
          ]
        }
      ]
    }
```

### 1.设置留言信息
```javascript
        childSetComment(newCommentData)
```
data是这样的
```javascript
[
    {
      "commenterOpenid": "o78Ah5db2_rU17LsTYArtsmMocf8",
      "message": "大爷在这儿",
      "time": "2020年8月17日14点52分",
      "username": "大爷",
      "identified": true,
      "imageUrl": "https://thirdwx.qlogo.cn/mmopen/vi_32/VCibicCsgOTabsCvClDsvkvhqpl9Cgt8aic2xYJxZEibSUmID8WzMEXAucReRddgBon7LCp2eiaf6iad8NMt6XRBM5oA/132",
      "response": [
        {
          "responderOpenid": "o78Ah5ev393S0TztSYjY11HUYVpM",
          "imageUrl": "https://thirdwx.qlogo.cn/mmopen/vi_32/DYAIOgq83epw08kkxQNnbELpp2PySBIplwt2hiaYSBQLZ7BmfApPVteUQsCpYsQsf8K1lSPiaH7Ew8qaicibgiaicp0g/132",
          "message": "爸爸好",
          "time": "2020年8月17日14点52分",
          "username": "儿子",
          "identified": true,
          "secondResponse": [
            {
              "responderOpenid": "o78Ah5db2_rU17LsTYArtsmMocf8",
              "toOpenid": "o78Ah5ev393S0TztSYjY11HUYVpM",
              "message": "不 我是你大爷",
              "username": "大爷"
            }
          ]
        }
      ]
    },
    {
      "commenterOpenid": "o78Ah5db2_rU17LsTYArtsmMocf8",
      "message": "hello",
      "time": "2020年8月17日14点52分",
      "username": "大爷",
      "identified": true,
      "imageUrl": "https://thirdwx.qlogo.cn/mmopen/vi_32/VCibicCsgOTabsCvClDsvkvhqpl9Cgt8aic2xYJxZEibSUmID8WzMEXAucReRddgBon7LCp2eiaf6iad8NMt6XRBM5oA/132",
      "response": [
        {
          "responderOpenid": "o78Ah5ev393S0TztSYjY11HUYVpM",
          "imageUrl": "https://thirdwx.qlogo.cn/mmopen/vi_32/DYAIOgq83epw08kkxQNnbELpp2PySBIplwt2hiaYSBQLZ7BmfApPVteUQsCpYsQsf8K1lSPiaH7Ew8qaicibgiaicp0g/132",
          "message": "hello 爸爸",
          "time": "2020年8月17日14点52分",
          "username": "儿子",
          "identified": true,
          "secondResponse": [
            {
              "responderOpenid": "o78Ah5db2_rU17LsTYArtsmMocf8",
              "toOpenid": "o78Ah5ev393S0TztSYjY11HUYVpM",
              "message": "儿子好啊",
              "username": "大爷"
            }
          ]
        }
      ]
    }
  ]
```
### 如果留言板的一级评论按钮被按下（一级评论，即直接评论最原始留言板的内容）
```javascript
        oneComment(event) 
```
这将触发父函数，注意进行绑定
```javascript
            this.triggerEvent('parentOneComment', {index: event.currentTarget.dataset.index})
```
