export const WHATSAPP_NUMBER = "6285263715747"

export type MenuItem = {
  id: string
  name: string
  price: string
  note?: string
  image: string
}

export type MenuCategory = {
  id: string
  label: string
  description: string
  items: MenuItem[]
}

export const MENU: MenuCategory[] = [
  {
    id: "special-bento",
    label: "Special Bento",
    description: "Sajian istimewa khas Kuninan, lengkap dengan minuman.",
    items: [
      {
        id: "bento-ayam-ompoh",
        name: "Bento Ayam Ompoh",
        price: "25k",
        note: "Include Bento Kuninan + Teh Panas/Dingin",
        image: "/images/bento-ayam.png",
      },
    ],
  },
  {
    id: "japanese-style",
    label: "Japanese Style",
    description: "Hidangan bergaya Jepang yang segar dan menggugah selera.",
    items: [
      {
        id: "japanese-ramen",
        name: "Japanese Ramen",
        price: "25k",
        image: "/images/japanese-ramen.png",
      },
      {
        id: "indomie-ramen",
        name: "Indomie Ramen",
        price: "20k",
        image: "/images/indomie-ramen.png",
      },
      {
        id: "norimaki-sushi",
        name: "Norimaki Sushi",
        price: "25k",
        image: "/images/norimaki-sushi.png",
      },
      {
        id: "onigiri",
        name: "Onigiri",
        price: "20k",
        image: "/images/onigiri.png",
      },
      {
        id: "maru-tempura-mix",
        name: "Maru Tempura Mix",
        price: "20k",
        image: "/images/tempura-mix.png",
      },
      {
        id: "maru-tempura-fish-cake",
        name: "Maru Tempura Fish Cake",
        price: "15k",
        image: "/images/tempura-fishcake.png",
      },
    ],
  },
]

export function buildWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function orderSingleItemLink(itemName: string) {
  return buildWhatsAppLink(
    `Halo Kuninan Restaurant, saya mau pesan: 1x ${itemName}.`,
  )
}
