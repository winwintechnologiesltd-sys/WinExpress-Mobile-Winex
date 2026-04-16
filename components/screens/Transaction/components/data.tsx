export type Transaction = {
    id: string
    title: string
    time: string
    amount: number
    type: "send" | "card" | "add"
  }
  

export type Section = {
    title: string
    data: Transaction[]
  }
  
  const SECTIONS: Section[] = [
    {
      title: "Today",
      data: [
        {
          id: "1",
          title: "Sent money to John Ahm..",
          time: "07:40 pm",
          amount: -3000,
          type: "send",
        },
        {
          id: "2",
          title: "Card Payment at Molabat..",
          time: "04:30 pm",
          amount: -3000,
          type: "card",
        },
        {
          id: "3",
          title: "Card Payment at Molabat..",
          time: "04:30 pm",
          amount: -3000,
          type: "card",
        },
        {
          id: "4",
          title: "Money added from Danny..",
          time: "04:30 pm",
          amount: 3000,
          type: "add",
        },
      ],
    },
    {
      title: "Yesterday",
      data: [
        {
          id: "5",
          title: "Money added from Danny..",
          time: "04:30 pm",
          amount: 3000,
          type: "add",
        },
        {
          id: "6",
          title: "Sent money to John Ahm..",
          time: "07:40 pm",
          amount: -3000,
          type: "send",
        },
      ],
    },
    {
      title: "27th August",
      data: [
        {
          id: "7",
          title: "Sent money to John Ahm..",
          time: "07:40 pm",
          amount: -3000,
          type: "send",
        },
        {
          id: "8",
          title: "Card Payment at Molabat..",
          time: "04:30 pm",
          amount: -3000,
          type: "card",
        },
      ],
    },
  ]
  
  export default SECTIONS;
