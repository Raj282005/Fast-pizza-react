import { useDispatch } from 'react-redux'
import { Button } from '../../ui/Button'
import { deleteItmes } from './cartSlice'

export const DeleteItems = ({pizzaId}) => {
  const dispatch=useDispatch()
  function deletePizza(){
    dispatch(deleteItmes(pizzaId))
  }
  return (
      <Button type="small" onClick={deletePizza}>Delete</Button>
  )
}
