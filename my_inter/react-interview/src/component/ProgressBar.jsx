import React from 'react'
//adding accesibility features
const ProgressBar = ({progressBar}) => {
  return (
    <div className='progress-bar-container'>
       <div className="inner" 
       role='progressbar'
       aria-valuemax={100}
         aria-valuemin={0}
         aria-valuenow={progressBar}
       style={{
        // width:`${progressBar}%`,
        transform:`translateX(-${100-progressBar}%)`,
        color:progressBar>5?"white":"black"
       }}>{progressBar}</div>
    </div>
  )
}

export default ProgressBar