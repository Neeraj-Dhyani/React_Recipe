import React from 'react'
import Card  from 'react-bootstrap/Card';
import  Button from 'react-bootstrap/Button';
import { useState } from 'react';

export default function Recipe({listitem}) {
  const [show, setShow] = useState(false)
  let {label, image, ingredients} = listitem.recipe
  return (
    <Card style={{ width: '25rem' }}>
      <Card.Img variant="top" src= {image} />
      <Card.Body>
        <Card.Title>{label}</Card.Title>
       
        <Button onClick={() => setShow(!show)}>
          {show ? 'Hide Ingredients' : 'Show Ingredients'}
        </Button>

        {show && (
        <Card.Text as="div">
            <ol>{ingredients.map((item, idx) => (
              <li key={idx}>{item.text}</li>
            ))}</ol>
        </Card.Text>
        )}      
      </Card.Body>

    </Card>
  )
}
