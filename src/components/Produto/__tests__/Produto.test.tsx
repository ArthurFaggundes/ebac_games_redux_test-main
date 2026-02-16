import { screen, fireEvent } from '@testing-library/react'

import Produto from '..'
import { renderizaComProvider } from '../../../utils/tests'

const jogo = {
  id: 2,
  categoria: 'RPG',
  imagem: '',
  plataformas: ['Windows', 'PS5', 'Xbox Series S/X'],
  preco: 199.9,
  precoAntigo: 299.9,
  titulo: 'Hogwarts Legacy'
}

describe('Testes para o componente produto', () => {
  test('Deve renderizar corretamente', () => {
    renderizaComProvider(<Produto game={jogo} />) // renderiza o componente Produto com o jogo de teste
    expect(screen.getByText('Hogwarts Legacy')).toBeInTheDocument() // verifica se o título do jogo está presente no documento
  })

  test('Deve adicionar um item ao carrinho', () => {
    const { store } = renderizaComProvider(<Produto game={jogo} />) // renderiza o componente Produto e obtém a store do Redux
    const botao = screen.getByTestId('btn-adicionar-produto')
    fireEvent.click(botao)
    expect(store.getState().carrinho.itens).toHaveLength(1) // verifica se o item foi adicionado ao carrinho, verificando o comprimento do array de itens no estado do Redux
  })
})
