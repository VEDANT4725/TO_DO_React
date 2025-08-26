import React, { useState } from 'react';
// Make sure to import your CSS file
import './App.css'; 

function A() { // Component names should start with an uppercase letter
    const [activity, setActivity] = useState("");
    const [listData, setListData] = useState([]);

    function addActivity() {
        if (activity.trim() !== '') { // Prevent adding empty tasks
            setListData((prevListData) => {
                const updatedList = [...prevListData, activity];
                setActivity("");
                return updatedList;
            });
        }
    }

    function removeActivity(i) {
        const updatedList2 = listData.filter((ele, id) => {
            return i !== id;
        });
        setListData(updatedList2);
    }

    function removeAll() {
        setListData([]);
    }

    return (
        <>
            <div className='todo-container'>
                <div className='header'>TODO List</div>
                <div className='input-section'>
                    <input 
                        type="text" 
                        className='input-field' 
                        placeholder='Enter your task' 
                        value={activity} 
                        onChange={(e) => setActivity(e.target.value)}
                    />
                    <button className='btn add-btn' onClick={addActivity}>Add</button>
                </div>
                
                {listData.length > 0 && listData.map((data, i) => {
                    return (
                        <div className='list-item' key={i}>
                            <p>{data}</p>
                            <button className='btn remove-btn' onClick={() => removeActivity(i)}>Remove</button>
                        </div>
                    )
                })}

                {listData.length >= 1 && (
                    <button className='btn remove-all-btn' onClick={removeAll}>Remove All</button>
                )}
            </div>
        </>
    );
}

export default A;