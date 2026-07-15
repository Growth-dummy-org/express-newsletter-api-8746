// Node/Express + TypeScript newsletter API (build variant 4)

export interface Newsletter {
  id: number
  name: string
  status?: string
}

const items: Newsletter[] = []
let seq = 0

export function all(): Newsletter[] {
  return items
}

export function add(name: string): Newsletter {
  const item: Newsletter = { id: ++seq, name }
  items.push(item)
  return item
}
