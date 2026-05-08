import ReactDOM from "react-dom/client"
import Whatsapp from './wp.js';

const root=ReactDOM.createRoot(document.getElementById("root"));

var member=[
    {
        pic:'./i1.jpeg',
        name:"Santhosh",
        content:"hey,joel,i here to help you please..."
    },
    {
        pic:'./i2.jpg',
        name:"jesica joel",
        content:"hey whats up mam, can i come there..."
    },
    {
        pic:'./i1.jpeg',
        name:"tharun kumar",
        content:"heey,joel,i here to help you please..."
    },
    {
        pic:'./i2.jpg',
        name:"peter parker",
        content:"hey,joel,i here to help you please..."
    },
    {
        pic:'./i1.jpeg',
        name:"Santhosh",
        content:"hey,joel,i here to help you please..."
    },
    {
        pic:'./i2.jpg',
        name:"jesica joel",
        content:"hey whats up mam, can i come there..."
    },
    {
        pic:'./i1.jpeg',
        name:"tharun kumar",
        content:"hey,joel,i here to help you please..."
    },
    {
        pic:'./i2.jpg',
        name:"peter parker",
        content:"hey,joel,i here to help you please..."
    }
];
root.render(
    <div>
        <Whatsapp members={member}></Whatsapp>
    </div>
    
)
