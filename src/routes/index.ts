import express from 'express'

const router = express.Router()
// Transforma em uma lista especifica do tipo produto
const ducks: IDucks[] = []

// Cria uma interface para produto
interface IDucks {
    name: string;
    descrytion: string;
}
// Retorna os produtos
router.get('/', (req, res) => {

    res.status(200).json(ducks)

})
// Retorna um produto especifico por id
router.get('/:id', (req, res) => {

    const { id } = req.params
    const index = parseInt(id) - 1
    
    res.status(200).json(ducks[index])

})
// Cria outro produto
router.post('/', (req, res) => {

    const newProduct: IDucks = req.body 

    ducks.push(newProduct)

    res.status(201).json(newProduct)

})

router.delete('/:id', (req, res) => {

    const { id } = req.params
    const index = parseInt(id) - 1

    ducks.splice(index, 1)

    res.status(200).json(ducks)

})

router.patch('/:id', (req, res) => {

    const { id } = req.params
    const updatedProduct: IDucks = req.body
    const index = parseInt(id) - 1

    ducks[index] = updatedProduct
    res.status(200).json(ducks)

})

export default router