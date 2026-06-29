document.addEventListener('DOMContentLoaded', () => {
    
    const ITEMS_PER_PAGE = 6;
    let currentCategory = 'all';
    let currentPage = 1;
    let filteredProjects = [...projetos];
    
    let modalProjectsImages = [];
    let currentImageIndex = 0;

    const projectsGrid = document.getElementById('projects-grid');
    const paginationContainer = document.getElementById('pagination-container');
    const filterTabs = document.querySelectorAll('.filter-tab');

    const modal = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalOverlay = document.getElementById('modal-overlay');
    
    const carouselImg = document.getElementById('carousel-img');
    const carouselPrevBtn = document.getElementById('carousel-prev-btn');
    const carouselNextBtn = document.getElementById('carousel-next-btn');
    const carouselCounter = document.getElementById('carousel-counter');
    const carouselDotsContainer = document.getElementById('carousel-dots-container');
    
    const modalProjectTitle = document.getElementById('modal-project-title');
    const modalProjectCategory = document.getElementById('modal-project-category');
    const modalProjectDesc = document.getElementById('modal-project-desc');
    const modalProjectLink = document.getElementById('modal-project-link');


    function renderProjects() {
        projectsGrid.innerHTML = '';
        
        if (filteredProjects.length === 0) {
            projectsGrid.innerHTML = `<p class="no-projects-msg">Nenhum projeto encontrado nesta categoria.</p>`;
            return;
        }

        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, filteredProjects.length);
        const projectsToDisplay = filteredProjects.slice(startIndex, endIndex);

        projectsToDisplay.forEach(project => {
            const card = document.createElement('article');
            card.className = 'project-card';
            
            const coverImage = (project.gallery && project.gallery.length > 0) 
                ? project.gallery[0].url 
                : 'https://via.placeholder.com/600x400';

            const categoryLabel = project.categoria === 'websites' ? 'Website' : 'Ferramenta';
            const categoryClass = project.categoria === 'websites' ? 'tag-website' : 'tag-tool';

            card.innerHTML = `
                <div class="project-thumbnail">
                    <img src="${coverImage}" alt="Capa do projeto ${project.nome}" loading="lazy">
                    <div class="thumbnail-overlay">
                        <button class="btn btn-primary btn-sm view-details-trigger">Ver Detalhes</button>
                    </div>
                </div>
                <div class="project-card-body">
                    <span class="project-card-tag ${categoryClass}">${categoryLabel}</span>
                    <h3 class="project-card-title">${project.nome}</h3>
                    <p class="project-card-desc">${project.descricao}</p>
                </div>
                <div class="project-card-footer">
                    <button class="btn btn-secondary btn-full-width view-details-trigger-footer">Ver Detalhes</button>
                    <a href="${project.link}" target="_blank" class="project-card-link-btn" title="Acessar projeto online" aria-label="Visitar site de ${project.nome}">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    </a>
                </div>
            `;

            const triggers = card.querySelectorAll('.view-details-trigger, .view-details-trigger-footer');
            triggers.forEach(trigger => {
                trigger.addEventListener('click', () => openProjectModal(project));
            });

            projectsGrid.appendChild(card);
        });
    }

    function renderPagination() {
        paginationContainer.innerHTML = '';
        
        const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE);
        if (totalPages <= 1) return;

        const prevBtn = document.createElement('button');
        prevBtn.className = 'pagination-btn' + (currentPage === 1 ? ' disabled' : '');
        prevBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            Anterior
        `;
        prevBtn.disabled = currentPage === 1;
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                updatePage();
            }
        });
        paginationContainer.appendChild(prevBtn);

        for (let i = 1; i <= totalPages; i++) {
            const pageNumBtn = document.createElement('button');
            pageNumBtn.className = 'pagination-btn num-btn' + (currentPage === i ? ' active' : '');
            pageNumBtn.textContent = i;
            pageNumBtn.addEventListener('click', () => {
                currentPage = i;
                updatePage();
            });
            paginationContainer.appendChild(pageNumBtn);
        }

        const nextBtn = document.createElement('button');
        nextBtn.className = 'pagination-btn' + (currentPage === totalPages ? ' disabled' : '');
        nextBtn.innerHTML = `
            Próximo
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
        `;
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.addEventListener('click', () => {
            if (currentPage < totalPages) {
                currentPage++;
                updatePage();
            }
        });
        paginationContainer.appendChild(nextBtn);
    }

    function updatePage() {
        const targetScroll = document.querySelector('.projects-section');
        if (targetScroll) {
            targetScroll.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        
        renderProjects();
        renderPagination();
    }

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            currentCategory = tab.getAttribute('data-category');
            currentPage = 1;

            if (currentCategory === 'all') {
                filteredProjects = [...projetos];
            } else {
                filteredProjects = projetos.filter(p => p.categoria === currentCategory);
            }

            renderProjects();
            renderPagination();
        });
    });

    function openProjectModal(project) {
        modalProjectTitle.textContent = project.nome;
        modalProjectCategory.textContent = project.categoria === 'websites' ? 'WEBSITE' : 'SISTEMA / FERRAMENTA';
        modalProjectCategory.className = 'modal-project-category ' + (project.categoria === 'websites' ? 'tag-website' : 'tag-tool');
        modalProjectDesc.textContent = project.descricao;
        modalProjectLink.href = project.link;
        modalProjectsImages = project.gallery || [];
        currentImageIndex = 0;

        renderCarouselDots();
        updateCarouselSlide();

        modal.style.display = 'flex';
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
        
        document.body.style.overflow = 'hidden';
    }

    function closeProjectModal() {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
        
        document.body.style.overflow = '';
    }

    function updateCarouselSlide() {
        if (modalProjectsImages.length === 0) return;
        
        const currentImg = modalProjectsImages[currentImageIndex];
        carouselImg.src = currentImg.url;
        carouselImg.alt = `Captura de tela ${currentImageIndex + 1} do projeto ${modalProjectTitle.textContent}`;

        carouselCounter.textContent = `${currentImageIndex + 1} / ${modalProjectsImages.length}`;

        const dots = carouselDotsContainer.querySelectorAll('.carousel-dot');
        dots.forEach((dot, idx) => {
            if (idx === currentImageIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function renderCarouselDots() {
        carouselDotsContainer.innerHTML = '';
        if (modalProjectsImages.length <= 1) return;

        modalProjectsImages.forEach((_, idx) => {
            const dot = document.createElement('button');
            dot.className = 'carousel-dot' + (idx === 0 ? ' active' : '');
            dot.setAttribute('aria-label', `Ir para imagem ${idx + 1}`);
            dot.addEventListener('click', () => {
                currentImageIndex = idx;
                updateCarouselSlide();
            });
            carouselDotsContainer.appendChild(dot);
        });
    }
    function nextSlide() {
        if (modalProjectsImages.length <= 1) return;
        currentImageIndex = (currentImageIndex + 1) % modalProjectsImages.length;
        updateCarouselSlide();
    }

    function prevSlide() {
        if (modalProjectsImages.length <= 1) return;
        currentImageIndex = (currentImageIndex - 1 + modalProjectsImages.length) % modalProjectsImages.length;
        updateCarouselSlide();
    }

    modalCloseBtn.addEventListener('click', closeProjectModal);
    modalOverlay.addEventListener('click', closeProjectModal);

    carouselNextBtn.addEventListener('click', nextSlide);
    carouselPrevBtn.addEventListener('click', prevSlide);

    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeProjectModal();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            prevSlide();
        }
    });

    renderProjects();
    renderPagination();
});
