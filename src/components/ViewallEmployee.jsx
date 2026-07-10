import React from 'react'
import { useState } from 'react'

const ViewallEmployee = () => {
    const [data,setdata]=useState(
        [
            {"name":"anu","employeecode":101,"phonenumber":123456789,"designation":"developer"},
            {"name":"anam","employeecode":102,"phonenumber":123456789,"designation":"developer"},
            {"name":"hari","employeecode":103,"phonenumber":123456789,"designation":"developer"},
            {"name":"manu","employeecode":104,"phonenumber":123456789,"designation":"developer"},
            {"name":"jabu","employeecode":105,"phonenumber":123456789,"designation":"developer"},
            {"name":"farsi","employeecode":106,"phonenumber":123456789,"designation":"developer"},
            {"name":"farzeen","employeecode":107,"phonenumber":123456789,"designation":"developer"},
        ]
    )

  return (
    
        <div>

        <div className="container mt-4">
        <h2 className="text-center mb-4">View All Employees</h2>

        <table className="table table-striped">
          <thead>
            <tr>
              <th>Name</th>
              <th>Employee Code</th>
              <th>Phone Number</th>
              <th>Designation</th>
            </tr>
          </thead>

          <tbody>
            {data.map(
                (value,index)=>{
                    return(
                         <tr>
                        <td>{value.name}</td>
                        <td>{value.employeecode}</td>
                        <td>{value.phonenumber}</td>
                        <td>{value.designation}</td>
                        </tr>
                    )
                }
            )
                
            }
           
             </tbody>
        </table>
      </div>

    </div>
    
  )
}

export default ViewallEmployee