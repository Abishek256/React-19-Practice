import {UserProfile} from "./UserProfile";
import {CandidateProfile} from "./CandidateProfile";
import {Product} from "./Product";
import {StyledForm} from "./StyledForm";
import {Hello} from "./Hello";
import {Welcome} from "./Welcome";
import {CardWrapper} from "./CardWrapper";
import {UserDetails} from "./UserDetails";
import {CustomButton} from "./CustomButton";
import {Contact} from "./Contact";
import {NewsLetter} from "./NewsLetter";
import {ProductList} from "./ProductList";
import {FormValidate} from "./FormValidate";
import {Menu} from "./Menu";
import Button from "./Button";
import { useState } from 'react'
import './App.css'


function App() {
  return (
   <div>
    <FormValidate title = "Fill your details" />
    <Menu />
    <Contact />
    <NewsLetter />
    <CustomButton text = "like" />
    <ProductList />
    <UserDetails name = "Abishek" isOnline = {true} role ="admin" />
    <UserDetails name = "Subiksha" isOnline = {false} role="moderator" />
    <CardWrapper title = "User Profile">
      <p> Abishek Subi</p>
      <p>abi@gmail.com</p>
      <button>Edit Profile</button>
    </CardWrapper>
    <Product title = "Laptops"  price ={50000} inStock = {true} categories = {["Electronics", "Computers"]}  />
    <Welcome  name = "Abishek" lastName = "Murugan" />
    <Welcome name = "Obu" />
    <Welcome name = "Subiksha"/>
    <CandidateProfile />
    <StyledForm title = " Fill Your Details" />
    <UserProfile />
    <Hello />
    <Button />
   </div>
  )
}

export default App
