// Dados do caderno de receitas
const COOKBOOK_DATA = {
  categories: [
    {
      id: "entradas",
      title: "Entradas",
      description: "Petiscos e aperitivos para começar bem",
      image: "./entradas.jpg",
      recipes: [
        {
          id: "bruschetta",
          title: "Bruschetta Italiana",
          description: "Clássico aperitivo italiano com tomate fresco e manjericão",
          time: "20 min",
          servings: "4 porções",
          difficulty: "Fácil",
          ingredients: [
            "4 fatias de pão italiano",
            "3 tomates maduros",
            "Manjericão fresco",
            "Azeite extra virgem",
            "Alho",
            "Sal e pimenta"
          ],
          steps: [
            "Corte os tomates em cubos pequenos e tempere com sal",
            "Pique o manjericão e misture aos tomates",
            "Torre o pão e esfregue alho",
            "Monte com a mistura de tomate e finalize com azeite"
          ]
        },
        {
          id: "focaccia-aperitivo",
          title: "Focaccia de Levain",
          description: "Focaccia, caponata, queijo colonial, salame e azeitonas pretas",
          time: "10 min",
          servings: "2 porções",
          difficulty: "Fácil",
          ingredients: [
            "4 fatias de Focaccia de levain",
            "1 ramecan de caponata",
            "1 ramecan de azeitonas pretas sem caroço",
            "Cubos de queijo colonial",
            "Fatias de salame"
          ],
          steps: [
            "Corte a focaccia em 4 cubos grandes",
            "Corte em cubos pequenos o queijo",
            "Fatias de salame em fileira enrole e coloque no ramecan para parecer uma flor"
          ]
        },
        {
          id: "carpaccio",
          title: "Carpaccio de Carne",
          description: "Finas fatias de carne crua com rúcula e parmesão",
          time: "15 min",
          servings: "2 porções",
          difficulty: "Médio",
          ingredients: [
            "200g de filé mignon",
            "Rúcula",
            "Lascas de parmesão",
            "Azeite",
            "Limão siciliano",
            "Alcaparras"
          ],
          steps: [
            "Congele levemente a carne por 30 min",
            "Corte fatias bem finas",
            "Disponha no prato com rúcula",
            "Finalize com parmesão, alcaparras e azeite"
          ]
        }
      ]
    },
    {
      id: "risotos",
      title: "Risotos",
      description: "Cremosos e reconfortantes, perfeitos para qualquer ocasião",
      image: "./risoto.jpg",
      recipes: [
        {
          id: "risoto-funghi",
          title: "Risoto de Funghi",
          description: "Risoto cremoso com mix de cogumelos",
          time: "15 min",
          servings: "2 porções",
          difficulty: "Médio",
          ingredients: [
            "200g de arroz arbóreo pronto",
            "Caldo de legumes",
            "100g de mix de cogumelos (shiitake, shimeji, champignon)",
            "Parmesão ralado",
            "Manteiga",
            "Sal temperado"
          ],
          steps: [
            "Caldo quente em panela separada",
            "Em outra panela refogue os cogumelos na manteiga",
            "Adicione o arroz pronto e mexa bem",
            "Adicione o caldo aos poucos, mexendo sempre",
            "Incorpore os cogumelos salteados",
            "Finalize com manteiga, parmesão e sal temperado"
          ]
        },
        {
          id: "risoto-limao",
          title: "Risoto de Limão Siciliano",
          description: "Refrescante e aromático, perfeito para dias quentes",
          time: "15 min",
          servings: "2 porções",
          difficulty: "Médio",
          ingredients: [
            "200g de arroz arbóreo pronto",
            "1 limão siciliano",
            "Caldo de legumes",
            "Parmesão",
            "Manteiga",
            "Raspas de limão",
            "30ml de suco de limão",
            "Sal temperado"
          ],
          steps: [
            "Caldo quente em panela separada",
            "Adicione o arroz pronto e mexa bem",
            "Adicione o caldo aos poucos, mexendo sempre",
            "Adicione suco de limão no final",
            "Finalize com raspas, manteiga, parmesão e sal temperado"
          ]
        },
        {
          id: "risoto-manjericao",
          title: "Risoto de Manjericão e molho de tomate seco",
          description: "Aromático e cremoso, com um toque fresco de manjericão",
          time: "15 min",
          servings: "2 porções",
          difficulty: "Médio",
          ingredients: [
            "200g de arroz arbóreo pronto",
            "10 folhas de manjericão fresco",
            "Caldo de legumes",
            "Parmesão",
            "Manteiga",
            "Molho de tomate seco",
            "Sal temperado"
          ],
          steps: [
            "Caldo quente em panela separada",
            "Adicione o arroz pronto e mexa bem",
            "Adicione o caldo aos poucos, mexendo sempre",
            "Adicione molho de tomate seco no final",
            "Finalize com folhas de manjericão, manteiga, parmesão e sal temperado"
          ]
        }
      ]
    },
    {
      id: "massas",
      title: "Massas",
      description: "Artesanais ou não, sempre deliciosas e satisfatórias",
      image: "./massas.jpg",
      recipes: [
        {
          id: "carbonara",
          title: "Carbonara Autêntica",
          description: "A verdadeira carbonara italiana, sem creme de leite",
          time: "25 min",
          servings: "2 porções",
          difficulty: "Médio",
          ingredients: [
            "200g de espaguete",
            "150g de bacon em cubos (guanciale se possível)",
            "3 gemas",
            "Pecorino romano",
            "Pimenta preta",
            "Sal"
          ],
          steps: [
            "Cozinhe a massa al dente",
            "Frite o bacon até dourar",
            "Misture gemas com pecorino",
            "Combine tudo fora do fogo",
            "Finalize com pimenta preta"
          ]
        },
        {
          id: "cacio-pepe",
          title: "Cacio e Pepe",
          description: "Apenas 3 ingredientes, sabor extraordinário",
          time: "20 min",
          servings: "2 porções",
          difficulty: "Difícil",
          ingredients: [
            "200g de espaguete",
            "200g de pecorino romano",
            "Pimenta preta em grãos"
          ],
          steps: [
            "Cozinhe a massa guardando a água",
            "Torre a pimenta e triture",
            "Crie uma emulsão com água da massa e queijo",
            "Misture com a massa e sirva imediatamente"
          ]
        }
      ]
    },
    {
      id: "carnes",
      title: "Carnes",
      description: "Suculentas e bem temperadas, o destaque de qualquer mesa",
      image: "./carnes.jpg",
      recipes: [
        {
          id: "picanha",
          title: "Picanha na Brasa",
          description: "O corte brasileiro por excelência (medalhão)",
          time: "30 min",
          servings: "2 porções",
          difficulty: "Médio",
          ingredients: [
            "1kg de picanha",
            "Sal grosso"
          ],
          steps: [
            "Deixe a carne em temperatura ambiente",
            "Tempere generosamente com sal grosso",
            "Grelhe com a gordura para cima primeiro",
            "Vire e finalize com a gordura para baixo"
          ]
        },
        {
          id: "entrecote",
          title: "Entrecote na manteiga",
          description: "Corte nobre em fatias de 2 dedos com manteiga aromatizada",
          time: "30 min",
          servings: "2 porções",
          difficulty: "Fácil",
          ingredients: [
            "200g de entrecote",
            "Sal temperado",
            "Manteiga",
            "Ramo de alecrim"
          ],
          steps: [
            "Deixe a carne em temperatura ambiente",
            "Tempere com cuidado todo o entrecote com sal temperado",
            "Panela bem quente com manteiga",
            "Adicione o alecrim para aromatizar a manteiga",
            "Sele a carne dos dois lados",
            "Deixe descansar por 2 min antes de fatiar"
          ]
        },
        {
          id: "costela",
          title: "Costela Desfiada",
          description: "Cozimento lento para máxima suculência",
          time: "4 horas",
          servings: "2 porções",
          difficulty: "Fácil",
          ingredients: [
            "300g de costela bovina",
            "Cebola, alho, louro",
            "Vinho tinto",
            "Sal e pimenta"
          ],
          steps: [
            "Sele a costela em panela quente",
            "Adicione aromáticos e vinho",
            "Cozinhe em fogo baixo por 4 horas",
            "Desfie e sirva"
          ]
        }
      ]
    },
    {
      id: "paes",
      title: "Pães & Fermentados",
      description: "A magia da fermentação em receitas artesanais",
      image: "./paes.jpg",
      recipes: [
        {
          id: "pao-fermentacao",
          title: "Pão de Fermentação Natural",
          description: "O autêntico sourdough caseiro",
          time: "24 horas",
          servings: "1 pão",
          difficulty: "Difícil",
          ingredients: [
            "500g de farinha",
            "100g de levain ativo",
            "350ml de água",
            "10g de sal"
          ],
          steps: [
            "Misture água e levain",
            "Adicione farinha e descanse 30 min",
            "Incorpore sal e sove",
            "Fermente por 4-6 horas",
            "Modele e leve à geladeira overnight",
            "Asse em panela de ferro a 250°C"
          ]
        },
        {
          id: "focaccia",
          title: "Focaccia",
          description: "Macia por dentro, crocante por fora",
          time: "3 horas",
          servings: "8 porções",
          difficulty: "Médio",
          ingredients: [
            "500g de farinha",
            "7g de fermento seco",
            "200g levain",
            "350ml de água morna",
            "Azeite generoso",
            "Sal grosso",
            "Alecrim"
          ],
          steps: [
            "Misture ingredientes, exceto fermento seco e sal",
            "Adicione água e azeite",
            "Deixe crescer por 2 horas",
            "Estique na forma, faça furinhos",
            "Adicione azeite, sal e alecrim",
            "Asse a 220°C por 25 min"
          ]
        },
        {
          id: "grissini",
          title: "Grissini",
          description: "Palitos crocantes de pão italiano",
          time: "2 horas",
          servings: "20 palitos",
          difficulty: "Médio",
          ingredients: [
            "400g de farinha",
            "7g de fermento seco",
            "250ml de água morna",
            "Azeite",
            "Sal",
            "Gergelim ou ervas"
          ],
          steps: [
            "Misture todos os ingredientes",
            "Deixe crescer por 1 hora",
            "Corte em tiras finas",
            "Estique em palitos",
            "Pincele com azeite e polvilhe gergelim",
            "Asse a 200°C por 15 min"
          ]
        }
      ]
    },
    {
      id: "confeitaria",
      title: "Confeitaria",
      description: "Doces e sobremesas para adoçar a vida",
      image: "./confeitaria.jpg",
      recipes: [
        {
          id: "petit-gateau",
          title: "Petit Gâteau",
          description: "Bolinho de chocolate com centro derretido",
          time: "25 min",
          servings: "4 porções",
          difficulty: "Médio",
          ingredients: [
            "200g de chocolate 70%",
            "100g de manteiga",
            "3 ovos",
            "100g de açúcar",
            "50g de farinha"
          ],
          steps: [
            "Derreta chocolate com manteiga",
            "Bata ovos com açúcar",
            "Misture tudo e adicione farinha",
            "Asse por 10-12 min a 200°C",
            "Sirva imediatamente com sorvete"
          ]
        },
        {
          id: "creme-brulee",
          title: "Crème Brûlée",
          description: "Creme com corteza de açúcar caramelizado",
          time: "30min + geladeira",
          servings: "4 porções",
          difficulty: "Médio",
          ingredients: [
            "200ml de creme de leite",
            "50ml de leite",
            "2 ovos",
            "50g de açúcar",
            "10 gotas de baunilha",
            "Açúcar mascavo para caramelizar"
          ],
          steps: [
            "Cozinhe até borbulhar o creme de leite, leite e baunilha",
            "Bata as gemas com açúcar",
            "Adicione às gemas em fio com o creme quente",
            "Apenas mexa para não cozinhar os ovos",
            "Despeje em ramequins",
            "Leve à geladeira por 2 horas",
            "Caramelize o topo com açúcar mascavo antes de servir"
          ]
        },
        {
          id: "cheesecake",
          title: "Cheesecake New York",
          description: "Cremoso e com base crocante",
          time: "1h30 + geladeira",
          servings: "10 porções",
          difficulty: "Médio",
          ingredients: [
            "500g de cream cheese",
            "200g de biscoito",
            "100g de manteiga",
            "200g de açúcar",
            "3 ovos",
            "100ml de creme de leite",
            "Raspas de 1 limão"
          ],
          steps: [
            "Triture biscoito com manteiga para a base",
            "Bata cream cheese com açúcar",
            "Adicione ovos um a um",
            "Asse em banho-maria a 160°C",
            "Deixe na geladeira por 6 horas"
          ]
        }
      ]
    }
  ]
};