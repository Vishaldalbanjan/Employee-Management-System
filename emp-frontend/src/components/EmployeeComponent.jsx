import React, { useEffect, useState } from 'react'
import { createEmployee, getEmployee, updateEmployee } from '../services/EmployeeService';
import { useNavigate, useParams } from 'react-router-dom';

const EmployeeComponent = () => {
    
    const [name,setName] = useState('');
    const [phone,setPhone] = useState('');
    const [email,setEmail] = useState('');

    const navigator=useNavigate();

    const {id} =useParams();

    const [error,setError] = useState({
        name:'',
        phone:'',
        email:''
    })


    useEffect(()=>{
        if(id){
            getEmployee(id).then((response)=>{
                setName(response.data.name);
                setPhone(response.data.phone);
                setEmail(response.data.email);
            }).catch((error)=>{
                console.error(error);
            })
        }
    },[id])




    function saveOrUpdateEmployee(e){
        e.preventDefault();

        if(validateForm()){
            const employee={name,phone,email};
            console.log(employee);

            if(id){
                updateEmployee(id,employee).then((response)=>{
                    console.log(response.data);
                    navigator('/employees')
                }).catch((error)=>{
                    console.error(error);
                })
            }
            else{
            createEmployee(employee).then((response)=>{
            console.log(response.data);
            navigator('/employees')
            }).catch((error)=>{
                    console.error(error);
            })
    }
        }
    }

    function validateForm(){
        let valid=true;
        const errorCopy ={...error}

        if(name.trim()){
            errorCopy.name='';
        }else{
            errorCopy.name='Name is Required';
            valid=false;
        }

        if(phone.trim()){
            errorCopy.phone='';
        }else{
            errorCopy.phone='Phone Number is Required';
            valid=false;
        }

        if(email.trim()){
            errorCopy.email='';
        }else{
            errorCopy.email='Email is Required';
        }
        setError(errorCopy)
        return valid;
    }

    function pageChange(){
        if(id){
            return <h2 className='text-center'>Update Employees</h2>;
        }
        else{
            return <h2 className='text-center'>Add Employees</h2>;
        }
    }

  return (
    <div className='container'>
        <br />
        <div className="row">
            {
                pageChange()
            }
            <div className="card col-md-6 offset-md-3 offset-md-3">
                
                <div className="card-body">
                    <form>
                        <div className="form-group mb-2">
                            <label className='form-label'>Name</label>
                            <input 
                            type="text"
                            placeholder='Enter the name'
                            name='name'
                            value={name}
                            className={`form-control ${error.name ? 'is-invalid':''}`}
                            onChange={(e)=>setName(e.target.value)} />
                            {error.name && <div className='invalid-feedback'>{error.name}</div>}
                        </div>
                        
                        <div className="form-group mb-2">
                            <label className='form-label'>Phone</label>
                            <input 
                            type="text"
                            placeholder='Enter the phone number'
                            name='phone'
                            value={phone}
                            className={`form-control ${error.phone ? 'is-invalid' :''}`}
                            onChange={(e)=>setPhone(e.target.value)} />
                            {error.phone && <div className='invalid-feedback'>{error.phone}</div>}
                        </div>
                        
                        <div className="form-group mb-2">
                            <label className='form-label'>Email</label>
                            <input 
                            type="email"
                            placeholder='Enter the email'
                            name='email'
                            value={email}
                            className={`form-control ${error.email ? 'is-invalid' :''}`}
                            onChange={(e)=>setEmail(e.target.value)} />
                            {error.email && <div className='invalid-feedback'>{error.email}</div>}
                        </div>
                        
                        <br />
                        <div className='btn btn-success' onClick={saveOrUpdateEmployee}>Submit</div>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default EmployeeComponent