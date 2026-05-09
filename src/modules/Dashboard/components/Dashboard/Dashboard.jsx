
import Header from '../../../Shared/components/Header/Header'
import headerImg from '../../../../assets/images/header-girl.png';
import RecipeMealsBanner from '../../../Shared/components/RecipeMealsBanner/RecipeMealsBanner';
import { useNavigate } from "react-router-dom";
import { AuthContext } from '../../../../context/AuthContext';
import { useContext } from 'react';

export default function Dashboard() {
  const {loginData} = useContext(AuthContext);

  const navigate = useNavigate();
  return<>
  <Header title={`Welcome ${loginData?.userName}`} 
  description={'This is a welcoming screen for the entry of the application , you can now see the options'}
  imgUrl={headerImg}/>

  <RecipeMealsBanner title={'Fill the'} buttonText={'Fill Recipes'} navigate = {() => navigate('/dashboard/recipe-data')}/>
  
  </>
}
