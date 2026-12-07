import React from 'react'
import './Viewer.css'
import { emotionList } from '../util/constans'
import { getEmotionImage } from '../util/getEmotionImage'



const Viewer = ({ emotionId, content }) => {

    const emotionItem = emotionList.find(
        item => String(item.emotionId) == String(emotionId)
    )
    return (
        <div className='Viewer'>
            <section className="viewer-img-section">
                <h4>오늘의 배변상태</h4>
                <div className={`emotion-img-wrapper img-${emotionId}`}>

                    <img src={getEmotionImage(emotionId)} alt={emotionItem.emotionName} />
                </div>
                <div>
                    {emotionItem.emotionName}
                </div>
            </section>
            <section className="content-section">
                <h4>오늘의 건강기록</h4>
                <div className="content-wrapper">
                    {content}
                </div>
            </section>
        </div>
    )
}

export default Viewer