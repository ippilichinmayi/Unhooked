import { useState } from "react";

function Timestamp({vec,onAddTimestamp,onDeleteTimestamp}) {

    function saveTimestamp() {
        const video = document.querySelector("video");
        if (!video) return;
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d");
        if(!ctx) return;
        ctx.drawImage(video, 0, 0);

        // WebP is far smaller than PNG here, so many more screenshots fit in Chrome's 10 MB limit.
        const image = canvas.toDataURL("image/webp", 0.8);

        const time = video.currentTime;   

        onAddTimestamp({time, image });
    }

    return (
        <div className="timestamp-container">
            <button onClick={saveTimestamp}>
                Save Note
            </button> 


        <div className="timestamp-list">

        {vec.map((item, index) => (
                <div className="timestamp-card" key={index}>
                    <img className="timestamp-image" src={item.image} alt="timeframe" onClick={() => {
        const video = document.querySelector("video");
        if (video) {
            video.currentTime = item.time;
            video.play();
        }
    }} />
                    {Math.floor(item.time / 60)}:{Math.floor(item.time % 60).toString().padStart(2, "0")} minutes
                    <button
                        className="timestamp-delete"
                        aria-label={`Delete screenshot ${index + 1}`}
                        onClick={() => onDeleteTimestamp(index)}
                    >
                        Delete
                    </button>
                </div>
            ))}

        </div>
           
        </div>
    );
}

export default Timestamp;