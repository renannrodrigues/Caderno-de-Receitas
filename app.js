// Estado da aplicação
const AppState = {
  hasEntered: false,
  currentPage: 0,
  selectedCategory: null,
  selectedRecipe: null,
  totalPages: 4
};

// Utilitários
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

function createElement(html) {
  const template = document.createElement('template');
  template.innerHTML = html.trim();
  return template.content.firstChild;
}

function animateIn(element, delay = 0) {
  setTimeout(() => {
    element.classList.add('page-transition-enter');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        element.classList.add('page-transition-active');
      });
    });
  }, delay);
}

// Componentes
class BookPage {
  render(content) {
    const template = $('#book-page-template').content.cloneNode(true);
    const contentDiv = template.querySelector('.page-content');
    contentDiv.innerHTML = content;
    return template;
  }
}

class WelcomePage {
  render() {
    return `
      <div class="fixed inset-0 z-0">
        <img src="./hero-kitchen.jpg" alt="Cozinha acolhedora" class="w-full h-full object-cover brightness-[0.35]">
      </div>

      <div class="relative z-10 text-center px-6 max-w-2xl mx-auto min-h-screen flex flex-col justify-center">
        <div class="animate-in" style="animation-delay: 0.2s">
          <span class="font-body text-sm uppercase tracking-[0.3em] text-white/90">Bem-vindo ao meu</span>
        </div>

        <h1 class="font-display text-5xl md:text-7xl text-white mt-4 mb-6 animate-in" style="animation-delay: 0.4s; text-shadow: 2px 2px 8px rgba(0,0,0,0.8)">
          Caderno de<br>
          <span class="italic" style="color: hsl(40, 55%, 60%); text-shadow: 2px 2px 8px rgba(0,0,0,0.8)">Receitas</span>
        </h1>

        <div class="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#C9A961] to-transparent mx-auto mb-6 animate-in" style="animation-delay: 0.6s"></div>

        <p class="font-body text-lg text-white mb-10 leading-relaxed animate-in" style="animation-delay: 0.8s; text-shadow: 1px 1px 6px rgba(0,0,0,0.9)">
          Receitas feitas com amor na minha cozinha.<br>
          Risotos cremosos, massas artesanais, carnes suculentas, e muito mais.
        </p>

        <button onclick="App.handleEnter()" class="group relative px-10 py-4 bg-primary text-white font-display text-lg rounded-full shadow-lg overflow-hidden mx-auto hover:bg-gold hover:scale-105 transition-all duration-300 animate-scale" style="animation-delay: 1s">
          <span class="relative z-10">Abrir o Livro</span>
        </button>

        <div class="mt-12 flex items-center justify-center gap-2 animate-fade" style="animation-delay: 1.2s">
          <span class="font-body text-sm italic text-white/90" style="text-shadow: 1px 1px 4px rgba(0,0,0,0.8)">"A cozinha é o coração da casa"</span>
        </div>
      </div>
    `;
  }
}

class AboutPage {
  render() {
    return `
      <div class="min-h-screen flex items-center justify-center px-6 py-16">
        <div class="max-w-4xl mx-auto">
          <div class="text-center mb-12 animate-in">
            <span class="font-body text-sm uppercase tracking-[0.3em] text-primary/80">Capítulo 1</span>
            <h2 class="font-display text-4xl md:text-5xl text-chocolate mt-3">
              Sobre <span class="italic text-primary">Mim</span>
            </h2>
            <div class="w-16 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-4"></div>
          </div>

          <div class="grid md:grid-cols-2 gap-12 items-center">
            <div class="space-y-6 animate-in" style="animation-delay: 0.2s">
              <p class="font-body text-lg text-foreground/90 leading-relaxed">
                Marcha! Sou apaixonado por culinária desde criança, quando cozinho, sinto que eu faço o que amo.
              </p>
              <p class="font-body text-lg text-foreground/90 leading-relaxed">
                Ao longo dos anos, fui colecionando receitas e técnicas que transformaram minha cozinha em um laboratório de sabores.
              </p>
              <p class="font-body text-lg text-foreground/90 leading-relaxed">
                Este caderno é minha forma de compartilhar essas experiências com você, na esperança de que também encontre alegria em cozinhar.
              </p>
            </div>

            <div class="grid grid-cols-1 gap-4">
              ${this.renderFeatures()}
            </div>
          </div>

          <div class="mt-16 text-center animate-in" style="animation-delay: 1s">
            <p class="font-display text-xl italic text-primary/80">
              "Cozinhar é um ato de amor que alimenta corpo e alma"
            </p>
          </div>
        </div>
      </div>
    `;
  }

  renderFeatures() {
    const features = [
      { icon: '❤️', title: 'Feito com Amor', desc: 'Cada receita é preparada com carinho e dedicação' },
      { icon: '👨‍🍳', title: 'Testado em cada cozinha que passei', desc: 'Todas as receitas foram feitas e aprovadas por cheffes experientes' },
      { icon: '🍽️', title: 'Simples & Saboroso', desc: 'Ingredientes acessíveis com resultados extraordinários' }
    ];

    return features.map((f, i) => `
      <div class="flex items-start gap-4 p-4 bg-card rounded-xl border border-border/50 shadow-sm animate-in" style="animation-delay: ${0.6 + i * 0.1}s">
        <div class="text-3xl">${f.icon}</div>
        <div>
          <h3 class="font-display text-lg text-chocolate">${f.title}</h3>
          <p class="font-body text-sm text-muted-foreground">${f.desc}</p>
        </div>
      </div>
    `).join('');
  }
}

class RecipeCategoryPage {
  render() {
    return `
      <div class="min-h-screen px-6 py-16">
        <div class="max-w-6xl mx-auto">
          <div class="text-center mb-12 animate-in">
            <span class="font-body text-sm uppercase tracking-[0.3em] text-primary/80">Capítulo 2</span>
            <h2 class="font-display text-4xl md:text-5xl text-chocolate mt-3">
              As <span class="italic text-primary">Receitas</span>
            </h2>
            <div class="w-16 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-4"></div>
            <p class="font-body text-muted-foreground mt-4">Clique em uma categoria para ver as receitas</p>
          </div>

          <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            ${this.renderCategories()}
          </div>
        </div>
      </div>
    `;
  }

  renderCategories() {
    return COOKBOOK_DATA.categories.map((cat, i) => `
      <div class="group cursor-pointer hover-lift animate-in" style="animation-delay: ${0.1 + i * 0.1}s" onclick="App.selectCategory('${cat.id}')">
        <div class="relative overflow-hidden rounded-2xl shadow-lg">
          <div class="aspect-[4/5] overflow-hidden">
            <img src="${cat.image}" alt="${cat.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
          </div>
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
          
          <div class="absolute bottom-0 left-0 right-0 p-5">
            <div class="backdrop-blur-sm bg-black/30 rounded-xl p-4 border border-white/10">
              <div class="flex items-center justify-between mb-2">
                <h3 class="font-display text-2xl text-white font-semibold">${cat.title}</h3>
                <span class="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-body text-white font-medium border border-white/30">
                  ${cat.recipes.length} receitas
                </span>
              </div>
              <p class="font-body text-sm text-white/90 leading-relaxed">${cat.description}</p>
              
              <div class="mt-3 space-y-1">
                ${cat.recipes.slice(0, 2).map(recipe => `
                  <div class="flex items-center gap-2 text-white/80">
                    <span class="w-1 h-1 rounded-full bg-white/60"></span>
                    <span class="font-body text-xs">${recipe.title}</span>
                  </div>
                `).join('')}
                ${cat.recipes.length > 2 ? `
                  <span class="font-body text-xs text-white/70 italic">
                    +${cat.recipes.length - 2} mais...
                  </span>
                ` : ''}
              </div>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }
}

class CategoryDetailPage {
  constructor(category) {
    this.category = category;
  }

  render() {
    if (AppState.selectedRecipe) {
      return this.renderRecipeDetail();
    }

    return `
      <div class="min-h-screen px-6 py-12">
        <div class="max-w-5xl mx-auto">
          <button onclick="App.backFromCategory()" class="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8 animate-in">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
            <span class="font-body">Voltar às categorias</span>
          </button>

          <div class="relative rounded-2xl overflow-hidden mb-10 h-48 md:h-64 animate-in">
            <img src="${this.category.image}" alt="${this.category.title}" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div class="absolute bottom-6 left-6 right-6">
              <div class="backdrop-blur-sm bg-black/30 rounded-xl p-5 border border-white/10 inline-block">
                <h1 class="font-display text-4xl md:text-5xl text-white font-semibold mb-2">${this.category.title}</h1>
                <p class="font-body text-white/90 text-lg">${this.category.description}</p>
              </div>
            </div>
          </div>

          <div class="mb-6 animate-in" style="animation-delay: 0.2s">
            <h2 class="font-display text-2xl text-chocolate">Receitas (${this.category.recipes.length})</h2>
          </div>

          <div class="grid sm:grid-cols-2 gap-6">
            ${this.renderRecipes()}
          </div>
        </div>
      </div>
    `;
  }

  renderRecipes() {
    return this.category.recipes.map((recipe, i) => `
      <div class="bg-card rounded-xl border border-border/50 p-6 cursor-pointer shadow-sm hover-lift animate-in" style="animation-delay: ${0.3 + i * 0.1}s" onclick="App.selectRecipe('${recipe.id}')">
        <h3 class="font-display text-xl text-chocolate mb-2">${recipe.title}</h3>
        <p class="font-body text-sm text-muted-foreground mb-4">${recipe.description}</p>
        
        <div class="flex flex-wrap gap-2">
          <span class="flex items-center gap-1 px-2 py-1 bg-secondary rounded-full text-xs font-body">
            ⏱️ ${recipe.time}
          </span>
          <span class="flex items-center gap-1 px-2 py-1 bg-sage-light rounded-full text-xs font-body text-sage">
            ${recipe.difficulty}
          </span>
        </div>
      </div>
    `).join('');
  }

  renderRecipeDetail() {
    const recipe = AppState.selectedRecipe;
    return `
      <div class="min-h-screen px-6 py-12">
        <div class="max-w-4xl mx-auto">
          <button onclick="App.backFromRecipe()" class="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8 animate-in">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
            <span class="font-body">Voltar para ${this.category.title}</span>
          </button>

          <div class="animate-in">
            <h1 class="font-display text-4xl md:text-5xl text-chocolate mb-2">${recipe.title}</h1>
            <p class="font-body text-lg text-muted-foreground mb-6">${recipe.description}</p>

            <div class="flex flex-wrap gap-4 mb-8">
              <div class="flex items-center gap-2 px-4 py-2 bg-secondary rounded-full">
                <span class="font-body text-sm">⏱️ ${recipe.time}</span>
              </div>
              <div class="flex items-center gap-2 px-4 py-2 bg-secondary rounded-full">
                <span class="font-body text-sm">👥 ${recipe.servings}</span>
              </div>
              <div class="flex items-center gap-2 px-4 py-2 bg-sage-light rounded-full">
                <span class="font-body text-sm text-sage">👨‍🍳 ${recipe.difficulty}</span>
              </div>
            </div>

            <div class="grid md:grid-cols-2 gap-8">
              <div class="bg-card rounded-2xl border border-border/50 p-6 animate-in" style="animation-delay: 0.2s">
                <h2 class="font-display text-2xl text-chocolate mb-4">Ingredientes</h2>
                <ul class="space-y-3">
                  ${recipe.ingredients.map(ing => `
                    <li class="flex items-start gap-3">
                      <span class="w-2 h-2 mt-2 rounded-full bg-primary shrink-0"></span>
                      <span class="font-body text-foreground/90">${ing}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>

              <div class="bg-card rounded-2xl border border-border/50 p-6 animate-in" style="animation-delay: 0.3s">
                <h2 class="font-display text-2xl text-chocolate mb-4">Modo de Preparo</h2>
                <ol class="space-y-4">
                  ${recipe.steps.map((step, i) => `
                    <li class="flex items-start gap-3">
                      <span class="w-7 h-7 rounded-full bg-primary text-primary-foreground font-display text-sm flex items-center justify-center shrink-0">
                        ${i + 1}
                      </span>
                      <span class="font-body text-foreground/90 pt-1">${step}</span>
                    </li>
                  `).join('')}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}

class BasicsPage {
  constructor() {
    this.basics = [
      {
        title: "Caldo de Legumes",
        time: "1h30",
        description: "Um caldo leve e aromático, perfeito para sopas e risotos que pedem delicadeza.",
        ingredients: ["Cenoura", "Cebola", "Salsão", "Alho-poró", "Tomilho fresco", "Folhas de louro"],
        icon: "🌿"
      },
      {
        title: "Caldo de Frango",
        time: "2h",
        description: "Rico, dourado e cheio de sabor, ideal para sopas, risotos e molhos especiais.",
        ingredients: ["Carcaça de frango", "Cenoura", "Cebola roxa", "Alho", "Tomilho", "Pimenta-do-reino"],
        icon: "🔥"
      },
      {
        title: "Caldo de Peixe",
        time: "2h",
        description: "Perfeito para pratos de frutos do mar, trazendo um sabor delicado e refrescante.",
        ingredients: ["Espinhas de peixe", "Cenoura", "Salsão", "Cebola", "Casca de limão", "Salsinha"],
        icon: "🔥"
      },
      {
        title: "Marinada Universal",
        time: "30min",
        description: "Realça qualquer carne com frescor e equilíbrio de sabores, pronta em poucos minutos.",
        ingredients: ["Azeite de oliva", "Alho picado", "Ervas finas", "Suco de limão", "Pimenta-do-reino moída"],
        icon: "💧"
      },
      {
        title: "Marinada Porco",
        time: "30min",
        description: "Marinada cítrica que deixa o porco suculento e cheio de aroma.",
        ingredients: ["Azeite", "Alho amassado", "Laranja", "Alecrim fresco", "Pimenta rosa"],
        icon: "💧"
      },
      {
        title: "Marinada Bovina",
        time: "30min",
        description: "Potente e aromática, perfeita para cortes bovinos robustos e saborosos.",
        ingredients: ["Azeite", "Alho", "Cebola roxa", "Mostarda Dijon", "Páprica defumada", "Pimenta-do-reino"],
        icon: "💧"
      },
      {
        title: "Marinada Frango",
        time: "30min",
        description: "Sabor suave e refrescante que penetra na carne de frango, deixando-a macia.",
        ingredients: ["Iogurte natural", "Alho picado", "Suco de limão", "Hortelã fresca", "Pimenta caiena"],
        icon: "💧"
      }
    ];
  }

  render() {
    return `
      <div class="min-h-screen px-6 py-16">
        <div class="max-w-5xl mx-auto">
          <div class="text-center mb-12 animate-in">
            <span class="font-body text-sm uppercase tracking-[0.3em] text-primary/80">Capítulo 3</span>
            <h2 class="font-display text-4xl md:text-5xl text-chocolate mt-3">
              Preparos <span class="italic text-primary">Base</span>
            </h2>
            <div class="w-16 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-4"></div>
            <p class="font-body text-muted-foreground mt-4 max-w-md mx-auto">
              Os segredos por trás de pratos extraordinários começam aqui
            </p>
          </div>

          <div class="grid lg:grid-cols-2 gap-8 items-start">
            <div class="relative rounded-2xl overflow-hidden shadow-xl animate-in" style="animation-delay: 0.2s">
              <img src="./caldos.jpg" alt="Caldos caseiros" class="w-full h-80 object-cover">
              <div class="absolute inset-0 bg-gradient-to-t from-chocolate/60 to-transparent"></div>
              <div class="absolute bottom-6 left-6 right-6">
                <p class="font-display text-xl text-primary-foreground">
                  "Um bom caldo é a alma de uma boa cozinha"
                </p>
              </div>
            </div>

            <div class="space-y-4">
              ${this.renderBasics()}
            </div>
          </div>

          <div class="mt-16 p-8 bg-card rounded-2xl border border-border/50 shadow-sm text-center animate-in" style="animation-delay: 0.8s">
            <h3 class="font-display text-2xl text-chocolate mb-3">Dica do Chef</h3>
            <p class="font-body text-foreground/80 max-w-xl mx-auto">
              Sempre congele seus caldos em porções individuais. Cubos de gelo de caldo são perfeitos para adicionar sabor instantâneo a qualquer preparo!
            </p>
          </div>
        </div>
      </div>
    `;
  }

  renderBasics() {
    return this.basics.map((item, i) => `
      <div class="bg-card rounded-xl border border-border/50 shadow-sm overflow-hidden animate-in" style="animation-delay: ${0.3 + i * 0.1}s">
        <div class="p-5">
          <div class="flex items-start justify-between mb-3">
            <div class="flex items-center gap-3">
              <div class="p-2 bg-sage-light rounded-lg">
                <span class="text-xl">${item.icon}</span>
              </div>
              <div>
                <h3 class="font-display text-lg text-chocolate">${item.title}</h3>
                <p class="font-body text-sm text-muted-foreground">${item.description}</p>
              </div>
            </div>
            <div class="flex items-center gap-1 px-2 py-1 bg-secondary rounded-full shrink-0">
              <span class="font-body text-xs text-foreground">⏱️ ${item.time}</span>
            </div>
          </div>

          <div class="flex flex-wrap gap-2">
            ${item.ingredients.map(ing => `
              <span class="px-2 py-1 bg-muted rounded-full font-body text-xs text-muted-foreground">
                ${ing}
              </span>
            `).join('')}
          </div>
        </div>
      </div>
    `).join('');
  }
}

class EndPage {
  render() {
    return `
      <div class="min-h-screen px-6 py-16">
        <div class="max-w-4xl mx-auto">
          <!-- Mensagem de agradecimento -->
          <div class="text-center mb-16">
            <div class="mb-8 animate-scale">
              <div class="w-20 h-20 mx-auto bg-terracotta-light/30 rounded-full flex items-center justify-center">
                <span class="text-4xl">❤️</span>
              </div>
            </div>

            <h2 class="font-display text-4xl md:text-5xl text-chocolate mb-4 animate-in" style="animation-delay: 0.2s">
              Obrigado por<br>
              <span class="italic text-primary">Visitar!</span>
            </h2>

            <div class="w-16 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6 animate-in" style="animation-delay: 0.4s"></div>

            <p class="font-body text-lg text-foreground/80 mb-8 leading-relaxed max-w-2xl mx-auto animate-in" style="animation-delay: 0.5s">
              Espero que tenha gostado de folhear meu caderno de receitas. 
              Cada prato aqui carrega memórias, sabores e muito amor. 
              Volte sempre que precisar de inspiração para cozinhar algo especial!
            </p>

            <button onclick="App.restart()" class="px-8 py-3 bg-primary text-primary-foreground font-display text-lg rounded-full shadow-lg hover:bg-chocolate transition-all duration-300 animate-in" style="animation-delay: 0.6s">
              Voltar ao Início
            </button>
          </div>

          <!-- Seção de Pessoas Especiais -->
          <div class="mt-20 animate-in" style="animation-delay: 0.7s">
            <div class="text-center mb-8">
              <h3 class="font-display text-3xl text-chocolate mb-3">
                Pessoas <span class="italic text-primary">Especiais</span>
              </h3>
              <p class="font-body text-muted-foreground">
                Com quem compartilho os melhores momentos à mesa
              </p>
              <div class="w-16 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-4"></div>
            </div>

            <!-- Grid de Fotos -->
            <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
              ${this.renderPhotoGallery()}
            </div>
          </div>

          <!-- Citação Final -->
          <div class="mt-16 p-8 bg-card rounded-2xl border border-border/50 shadow-sm text-center animate-in" style="animation-delay: 1s">
            <p class="font-display text-xl md:text-2xl italic text-primary/80 mb-2">
              "A melhor receita é aquela compartilhada com quem amamos"
            </p>
          </div>

          <!-- Rodapé -->
          <div class="mt-12 pt-8 border-t border-border text-center animate-in" style="animation-delay: 1.2s">
            <p class="font-body text-sm text-muted-foreground mb-2">
              Feito com ❤️ na cozinha
            </p>
            <p class="font-body text-xs text-muted-foreground/60">
              ${new Date().getFullYear()} • Caderno de Receitas
            </p>
          </div>
        </div>
      </div>
    `;
  }

  renderPhotoGallery() {
    const photos = [
      { src: './foto1.jpg', alt: 'Momento especial 1', caption: 'Na cozinha' },
      { src: './foto2.jpg', alt: 'Momento especial 2', caption: 'Em família' },
      { src: './foto3.jpg', alt: 'Momento especial 3', caption: 'Celebrando' },
      { src: './foto4.jpg', alt: 'Momento especial 4', caption: 'Jantares' },
      { src: './foto5.jpg', alt: 'Momento especial 5', caption: 'Amigos' },
      { src: './foto6.jpg', alt: 'Momento especial 6', caption: 'Momentos' }
    ];

    return photos.map((photo, i) => `
      <div class="group relative overflow-hidden rounded-xl aspect-square bg-secondary animate-in" style="animation-delay: ${0.8 + i * 0.1}s">
        <img 
          src="${photo.src}" 
          alt="${photo.alt}" 
          class="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-75"
          onerror="this.src='https://via.placeholder.com/400x400/D4A574/8B5A2B?text=${encodeURIComponent(photo.caption)}'"
        >
        <div class="absolute inset-0 bg-gradient-to-t from-chocolate/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div class="absolute bottom-4 left-4 right-4">
            <p class="font-body text-sm text-primary-foreground font-medium">
              ${photo.caption}
            </p>
          </div>
        </div>
      </div>
    `).join('');
  }
}

class Navigation {
  render() {
    const template = $('#navigation-template').content.cloneNode(true);
    const dotsContainer = template.querySelector('.nav-dots');
    
    for (let i = 0; i < AppState.totalPages; i++) {
      const dot = createElement(`
        <div class="w-2 h-2 rounded-full transition-all duration-300 ${
          i === AppState.currentPage ? 'bg-primary w-6' : 'bg-muted-foreground/30'
        }"></div>
      `);
      dotsContainer.appendChild(dot);
    }

    return template;
  }

  updateButtons() {
    const prevBtn = $('.nav-prev');
    const nextBtn = $('.nav-next');
    
    prevBtn.disabled = AppState.currentPage === 0;
    nextBtn.disabled = AppState.currentPage === AppState.totalPages - 1;
  }
}

// Aplicação Principal
const App = {
  bookPage: new BookPage(),
  navigation: new Navigation(),

  init() {
    this.render();
    this.attachEventListeners();
  },

  render() {
    const app = $('#app');
    app.innerHTML = '';

    let pageContent;
    
    if (!AppState.hasEntered) {
      pageContent = new WelcomePage().render();
    } else if (AppState.selectedCategory) {
      const category = COOKBOOK_DATA.categories.find(c => c.id === AppState.selectedCategory);
      pageContent = new CategoryDetailPage(category).render();
    } else {
      const pages = [
        new AboutPage(),
        new RecipeCategoryPage(),
        new BasicsPage(),
        new EndPage()
      ];
      pageContent = pages[AppState.currentPage].render();
    }

    const bookPageElement = this.bookPage.render(pageContent);
    app.appendChild(bookPageElement);

    if (AppState.hasEntered && !AppState.selectedCategory) {
      const navElement = this.navigation.render();
      app.appendChild(navElement);
      
      setTimeout(() => {
        $('.page-nav').style.opacity = '1';
        this.navigation.updateButtons();
      }, 500);
    }
  },

  attachEventListeners() {
    document.addEventListener('click', (e) => {
      if (e.target.closest('.nav-prev')) this.handlePrevious();
      if (e.target.closest('.nav-next')) this.handleNext();
    });
  },

  handleEnter() {
    AppState.hasEntered = true;
    this.render();
  },

  handlePrevious() {
    if (AppState.currentPage > 0) {
      AppState.currentPage--;
      this.render();
    }
  },

  handleNext() {
    if (AppState.currentPage < AppState.totalPages - 1) {
      AppState.currentPage++;
      this.render();
    }
  },

  selectCategory(categoryId) {
    AppState.selectedCategory = categoryId;
    this.render();
  },

  selectRecipe(recipeId) {
    const category = COOKBOOK_DATA.categories.find(c => c.id === AppState.selectedCategory);
    const recipe = category.recipes.find(r => r.id === recipeId);
    AppState.selectedRecipe = recipe;
    this.render();
  },

  backFromCategory() {
    AppState.selectedCategory = null;
    this.render();
  },

  backFromRecipe() {
    AppState.selectedRecipe = null;
    this.render();
  },

  restart() {
    AppState.hasEntered = false;
    AppState.currentPage = 0;
    AppState.selectedCategory = null;
    AppState.selectedRecipe = null;
    this.render();
  }
};

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});