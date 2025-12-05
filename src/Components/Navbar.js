import React, { useState } from 'react'
import styles from '../CSS/navbar.module.css'
import { Menu , Bell ,Search } from "lucide-react";
function Navbar() {
  const [menuopen,setMenuopen]=useState(false);
  return (
    <>
    <div className={styles.container}>
      <div className={styles.searchBar}> 
        <div className={styles.logo} onClick={()=>setMenuopen(!menuopen)}>
            <Menu />
        </div>
        {/* <Search /> */}
        <input
          type="text"
          placeholder={` Search employees,projects,tasks...`}
          className={styles.searchInput}
        />
      </div>
      <div className={styles.right}>
        <div className={styles.notification}>
            <Bell />
        </div>
        <div className={styles.profile}>
            <div className={styles.profilepic}>A</div>
            <span>Admin</span>
        </div>
      </div>
    </div>
      {menuopen && <div className={styles.mobilemenu}>
        </div>}
</>
  )
}

export default Navbar
