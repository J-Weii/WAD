import { Alert } from 'react-native';
import { server } from '../../../metro.config';

const serverPath = 'http://10.0.2.2:5000';

export const getPlaces = async() => {
    /* Complete the code here */
    let url = serverPath + '/api/places';

    let placeData = await fetch(url).then(response => {
      if(!response.ok){
        Alert.alert('Error', response.status.toString());
        throw Error('Error ' + response.status);
  }
  return response.json();
    }).catch(error => {
      Alert.alert('Error', error.message);
    })

    return placeData;
}


export const getPlaceById = async( placeId: string ) => {
  /* Complete the code here */
  let url = serverPath + '/api/places/' + placeId;
  
  let placeData = await fetch(url).then(response => {
    if(!response.ok){
      Alert.alert('Error', response.status.toString());
      throw Error('Error ' + response.status);
    }
    return response.json();
  }).catch(error => {
    Alert.alert('Error', error.message);
  })

  return placeData;
}


export const createPlace = async( 
        name: string,
        city : string,
        date : number,
    ) => {

    /* Complete the code here */
    let url = serverPath + '/api/places';

    fetch(url, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: name,
        city: city,
        date: date
      })
    }).then(response => {
      if(!response.ok){
        Alert.alert('Error', response.status.toString());
        throw Error('Error ' + response.status);
      }
      return response.json();
    }).catch(error => {
      Alert.alert('Error', error.message);
    })
}

export const updatePlace = async( 
    name: string,
    city : string,
    date : number,
    placeId: string
) => {
  /* Complete the code here */
  let url = serverPath + '/api/places/' + placeId;

  fetch(url,{
    method: 'PUT',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      id: placeId,
      name: name,
      city: city,
      date: date
    })
  })
}

export const deletePlace = async( placeId: string ) => {
  /* Complete the code here */
  let url = serverPath + '/api/places/' + placeId;

  fetch(url,{
    method: 'DELETE',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      id: placeId
    })
  }).then(response => {
    if(!response.ok){
      Alert.alert('Error', response.status.toString());
      throw Error('Error ' + response.status);
    }
    return response.json();
  }).then( responseJSON => {
    if(responseJSON.affected == 0){
      Alert.alert('No record found');
    }
  }).catch(error => {
    Alert.alert('Error', error.message);
  })
}