import { Component } from 'react'
import { ListGroup } from 'react-bootstrap'

const Table = (props) => {
  // state = {
  //   selected: '', // ma poi diventerà 'Uno", 'Due' oppure 'Tre'
  // }

  const checkSelected = (value) =>
    value === props.selectedFromApp ? 'selezionato' : ''

  return (
    <>
      <ListGroup className="text-dark">
        <ListGroup.Item
          onClick={() => props.setAppState('Uno')}
          className={checkSelected('Uno')}
        >
          Uno
        </ListGroup.Item>
        <ListGroup.Item
          onClick={() => props.setAppState('Due')}
          className={checkSelected('Due')}
        >
          Due
        </ListGroup.Item>
        <ListGroup.Item
          onClick={() => props.setAppState('Tre')}
          className={checkSelected('Tre')}
        >
          Tre
        </ListGroup.Item>
      </ListGroup>
      <p className="mt-3">Stato del componente: {props.selectedFromApp}</p>
    </>
  )
}

export default Table
