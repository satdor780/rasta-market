export const deliveryPrices = {
    courier: {
      resin: {
        1: 5,
        2: 8,
        3: undefined
      },
      grass: {
        1: 10,
        2: 14,
        3: undefined
      },
    },
  
    warehouse: {
      resin: {
        1: 6,
        2: 9,
        3: 13,
      },
      grass: {
        1: 11,
        2: 16,
        3: undefined
      },
    },
  } as const;
  
  export type DeliveryPrices = typeof deliveryPrices;
  export type Profession = keyof typeof deliveryPrices;
  export type ProductType = keyof typeof deliveryPrices[Profession];
  export type WeightType = 1 | 2 | 3



  
  