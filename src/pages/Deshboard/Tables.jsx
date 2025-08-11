import React from 'react'
import SiteBar from '../../modules/SiteBar'
import { Authors, Projects } from "../index"

const Tables = () => {
  return (
    <div>
      <SiteBar/>
      <div>
        <Authors/>
        <Projects/>
      </div>
    </div>
  )
}

export default Tables
