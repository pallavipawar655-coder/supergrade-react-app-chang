import React from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./GetCallBack.css";
function GetaCallBack({ closeCalendar }){
    const [date, setDate] = React.useState(new Date());
    const [isDateSelected, setIsDateSelected] = React.useState(false);
    const [selectedTime ,setSelectedTime] = React.useState(null);
    const [step,setStep] = React.useState(1);
    
    const generateSlot = ()=>{
        let slots = [];
        let start = 11;
        let end = 18;

        for(let h=start; h<end; h++){
            slots.push(`${h}:00`);
            slots.push(`${h}:30`);
        }
        return slots;
    };

    const handleDateChange = (newDate) => {
        setDate(newDate);
        setIsDateSelected(true);
    };

    return(
        <div className="schedule-container" onClick={closeCalendar}>
            <div className="schedule-box" onClick={(e) => e.stopPropagation()}>
                <button 
                    className="close-btn" 
                    type="button"
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        closeCalendar();
                    }}
                >
                    &times;
                </button>
                {/* step 1 */}
                {step === 1 && (
                    <>
                        <div className="calendar-section">
                            <h3>Select a Date</h3>
                            <Calendar 
                                onChange={handleDateChange} 
                                value={date} 
                                tileDisabled={({ date }) => {
                                    const today = new Date();
                                    today.setHours(0, 0, 0, 0);
                                    return date < today || date.getDay() === 0 || date.getDay() === 6;
                                }}
                            />
                        </div>
                        {isDateSelected && (
                            <div className="time-section">
                                <h3>Select Time</h3>
                                <div className="slots">
                                {generateSlot().map((slot, index) => (
                                    <div key={index} className="slot-row">
                                        <button onClick={() => setSelectedTime(slot)}>{slot}</button>
                                        {selectedTime === slot && (
                                            <button className="next-btn" onClick={() => setStep(2)}>
                                                Next
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                            </div>
                        )}
                    </>
                )}

                {/* step 2 */}
                {step === 2 && (
                    <div className="form-section">
                        <h3>Schedule Event</h3>
                        <p><b>Date:</b>{date.toDateString()}</p>
                        <p><b>Time:</b>{selectedTime}</p>
                        <input type="text" placeholder="Full Name" />
                        <input type="email" placeholder="Email" />
                        <input type="text" placeholder="Phone" />
                        
                        <button className="Submit-btn" onClick={() => setStep(3)}>
                        Schedule Event
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default GetaCallBack;