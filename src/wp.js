import './style.css';
import { useState } from 'react';

function Whatsapp(props){

    const [search,setSearch] = useState('');

    const filteredMembers = props.members.filter((item) => {
        return (
            item.name.toLowerCase().includes(search.toLowerCase()) ||
            item.content.toLowerCase().includes(search.toLowerCase())
        );
    });

    return(
    <div className='whole'>

        <div className='search'>
            <input
                placeholder='Search'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>

        <div className='chats'>

            {
                filteredMembers.map(function(item,index){
                    return (
                        <div className='box' key={index}>

                            <div className='photo'>
                                <img src={item.pic} alt='dp' />
                            </div>

                            <div className='content'>
                                <p style={{fontSize:'large', fontWeight:'600'}}>
                                    {item.name}
                                </p>

                                <p style={{fontSize:'medium', fontWeight:'200'}}>
                                    {item.content}
                                </p>
                            </div>

                            <div className='time'>
                                <p>11:15</p>
                            </div>

                        </div>
                    );
                })
            }

        </div>
    </div>
    )
}

export default Whatsapp;