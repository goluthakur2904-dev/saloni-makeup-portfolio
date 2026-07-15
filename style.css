
/* ===========================
        RESET
=========================== */

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
}

html{
    scroll-behavior:smooth;
}

body{

    font-family:'Poppins',sans-serif;

    background:#0b0809;

    color:#ffffff;

    overflow-x:hidden;

}


:root{

    --gold:#d4af37;

    --gold-light:#f3d98b;

    --dark:#0b0809;

    --dark-light:#151011;

    --text:#c8c8c8;

}


a{

    text-decoration:none;

    color:inherit;

}


ul{

    list-style:none;

}


img{

    width:100%;

    display:block;

}


.container{

    width:90%;

    max-width:1200px;

    margin:auto;

}



section{

    padding:100px 0;

}


/* ===========================
        LOADER
=========================== */


#loader{

    position:fixed;

    top:0;

    left:0;

    width:100%;

    height:100vh;

    background:#0b0809;

    display:flex;

    justify-content:center;

    align-items:center;

    z-index:9999;

}


#loader h1{

    font-family:'Cormorant Garamond',serif;

    font-size:80px;

    letter-spacing:15px;

    color:var(--gold);

    animation:loader 1.5s ease-in infinite;

}



@keyframes loader{


    0%{

        opacity:0;

        transform:scale(.8);

    }


    50%{

        opacity:1;

        transform:scale(1);

    }


    100%{

        opacity:0;

        transform:scale(1.1);

    }

}



/* ===========================
        HEADER
=========================== */


#header{

    position:fixed;

    width:100%;

    top:0;

    left:0;

    z-index:1000;

    transition:.4s;

}



.navbar{

    height:90px;

    display:flex;

    align-items:center;

    justify-content:space-between;

}



.logo{

    font-family:'Cormorant Garamond',serif;

    font-size:45px;

    letter-spacing:5px;

    color:var(--gold);

    font-weight:700;

}



.nav-links{

    display:flex;

    gap:35px;

}



.nav-links a{

    font-size:15px;

    position:relative;

    transition:.3s;

}



.nav-links a::after{

    content:"";

    position:absolute;

    left:0;

    bottom:-8px;

    width:0;

    height:2px;

    background:var(--gold);

    transition:.3s;

}



.nav-links a:hover{

    color:var(--gold);

}



.nav-links a:hover::after{

    width:100%;

}



.menu-btn{

    display:none;

    font-size:30px;

    color:var(--gold);

    cursor:pointer;

}



/* ==========================================
            HERO SECTION
========================================== */

.hero{
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: center;
    overflow: hidden;
    padding: 120px 0 80px;
    background:
    radial-gradient(circle at 85% 20%, rgba(212,175,55,.12), transparent 35%),
    radial-gradient(circle at 15% 80%, rgba(255,255,255,.03), transparent 40%),
    #0b0809;
}

/* Glow */

.hero-glow{
    position:absolute;
    width:700px;
    height:700px;
    border-radius:50%;
    background:radial-gradient(circle,rgba(212,175,55,.18),transparent 70%);
    right:-250px;
    top:-180px;
    filter:blur(40px);
    pointer-events:none;
}

/* Layout */

.hero-wrapper{
    display:grid;
    grid-template-columns:1.1fr .9fr;
    align-items:center;
    gap:60px;
    position:relative;
    z-index:2;
}

/* LEFT */

.hero-content{
    max-width:650px;
}

.hero-tag{
    display:inline-flex;
    align-items:center;
    gap:10px;
    padding:10px 20px;
    border:1px solid rgba(212,175,55,.35);
    border-radius:50px;
    color:var(--gold);
    background:rgba(255,255,255,.03);
    backdrop-filter:blur(12px);
    font-size:14px;
    letter-spacing:2px;
    margin-bottom:25px;
}

.hero-small{
    font-family:'Cormorant Garamond',serif;
    font-size:48px;
    font-weight:400;
    color:#fff;
    margin-bottom:5px;
}

.hero-title{
    font-family:'Cormorant Garamond',serif;
    font-size:110px;
    line-height:.9;
    letter-spacing:10px;
    color:transparent;
    -webkit-text-stroke:2px rgba(212,175,55,.9);
    text-transform:uppercase;
    margin-bottom:25px;
}

.hero-description{
    font-size:17px;
    line-height:1.9;
    color:#bdbdbd;
    max-width:560px;
    margin-bottom:40px;
}

/* Buttons */

.hero-buttons{
    display:flex;
    gap:20px;
    margin-bottom:50px;
}

.hero-buttons .btn{
    min-width:210px;
    text-align:center;
    padding:16px 34px;
    border-radius:60px;
    transition:.4s;
}

.hero-buttons .btn-primary{
    background:linear-gradient(135deg,#d4af37,#f3d98b);
    color:#111;
    font-weight:600;
}

.hero-buttons .btn-primary:hover{
    transform:translateY(-6px);
    box-shadow:0 15px 40px rgba(212,175,55,.35);
}

.hero-buttons .btn-secondary{
    border:1px solid rgba(212,175,55,.45);
    color:#fff;
    background:rgba(255,255,255,.03);
    backdrop-filter:blur(10px);
}

.hero-buttons .btn-secondary:hover{
    background:rgba(212,175,55,.12);
    border-color:var(--gold);
}
/* ==========================================
            HERO STATS
========================================== */

.hero-stats{

    display:grid;

    grid-template-columns:repeat(4,1fr);

    gap:18px;

}


.stat-box{

    position:relative;

    padding:22px 18px;

    border-radius:22px;

    background:rgba(255,255,255,.05);

    backdrop-filter:blur(20px);

    -webkit-backdrop-filter:blur(20px);

    border:1px solid rgba(255,255,255,.08);

    overflow:hidden;

    transition:.4s ease;

}


.stat-box::before{

    content:"";

    position:absolute;

    inset:0;

    background:linear-gradient(
        135deg,
        rgba(212,175,55,.18),
        transparent 60%
    );

    opacity:0;

    transition:.4s;

}


.stat-box:hover{

    transform:translateY(-10px);

    border-color:rgba(212,175,55,.45);

    box-shadow:0 20px 45px rgba(0,0,0,.35);

}


.stat-box:hover::before{

    opacity:1;

}


.stat-box h2{

    font-size:34px;

    font-weight:700;

    color:var(--gold);

    margin-bottom:8px;

    font-family:'Cormorant Garamond',serif;

}


.stat-box p{

    font-size:14px;

    color:#d6d6d6;

    line-height:1.5;

}



/* ==========================================
            HERO IMAGE
========================================== */

.hero-image{
    position: relative;
    width: 430px;
    height: 430px;
    margin: auto;

    border-radius: 50%;
    overflow: hidden;      /* Image circle ke bahar nahi jayegi */

    display: flex;
    justify-content: center;
    align-items: center;
}

.hero-image img{
    width: 100%;
    height: 100%;

    object-fit: cover;      /* Circle ko poora fill karegi */
    object-position: center top; /* Zarurat pade to center bottom bhi kar sakte ho */

    border-radius: 50%;
    z-index: 2;
}


.circle-ring{
    position: absolute;

    inset: 0;              /* Hero-image ke size ke barabar */

    border: 3px solid rgba(212,175,55,.9);
    border-radius: 50%;

    z-index: 3;
    pointer-events: none;

    box-shadow:
        0 0 35px rgba(212,175,55,.2),
        inset 0 0 25px rgba(212,175,55,.12);
}


.circle-ring::before{

    content:"";

    position:absolute;

    inset:14px;

    border:1px dashed rgba(212,175,55,.35);

    border-radius:50%;

}


.circle-ring::after{

    content:"";

    position:absolute;

    width:18px;

    height:18px;

    background:var(--gold);

    border-radius:50%;

    top:55px;

    right:55px;

    box-shadow:0 0 25px rgba(212,175,55,.9);

}
.circle-ring span{

    position:absolute;

    width:14px;

    height:14px;

    border-radius:50%;

    background:var(--gold);

    top:40px;

    right:30px;

    box-shadow:

    0 0 15px rgba(212,175,55,.8),

    0 0 30px rgba(212,175,55,.6);

}



/* ==========================================
            SCROLL
========================================== */

.scroll-down{

    position:absolute;

    left:50%;

    bottom:30px;

    transform:translateX(-50%);

    display:flex;

    flex-direction:column;

    align-items:center;

    gap:8px;

    color:var(--gold);

    letter-spacing:2px;

    font-size:13px;

}


.scroll-down i{

    font-size:22px;

    animation:scrollMove 1.6s infinite;

}
/* ==========================================
            HERO ANIMATIONS
========================================== */

@keyframes heroFloat{

    0%{
        transform:translateY(0px);
    }

    50%{
        transform:translateY(-15px);
    }

    100%{
        transform:translateY(0px);
    }

}
 
 
@keyframes ringRotate{

    from{
        transform:rotate(0deg);
    }

    to{
        transform:rotate(360deg);
    }

}


@keyframes scrollMove{

    0%{
        transform:translateY(0);
        opacity:1;
    }

    50%{
        transform:translateY(10px);
        opacity:.5;
    }

    100%{
        transform:translateY(0);
        opacity:1;
    }

} 


/* ==========================================
        HERO ENTRANCE ANIMATION
========================================== */

.hero-content{

    animation:heroLeft .9s ease forwards;

}

.hero-image{

    animation:heroRight .9s ease forwards;

}


@keyframes heroLeft{

    from{

        opacity:0;

        transform:translateX(-80px);

    }

    to{

        opacity:1;

        transform:translateX(0);

    }

}


@keyframes heroRight{

    from{

        opacity:0;

        transform:translateX(80px);

    }

    to{

        opacity:1;

        transform:translateX(0);

    }

}


/* ==========================================
        RESPONSIVE
========================================== */

@media(max-width:1100px){

    .hero-wrapper{

        grid-template-columns:1fr;
        text-align:center;
        gap:70px;

    }

    .hero-content{

        max-width:100%;

    }

    .hero-description{

        max-width:700px;
        margin:0 auto 40px;

    }

    .hero-buttons{

        justify-content:center;

    }

    .hero-stats{

        max-width:800px;
        margin:auto;

    }

    .hero-image{

        order:-1;

    }

}


.nav-links a.active{

    color:var(--gold);

}

.nav-links a.active::after{

    width:100%;

}

/* ==========================================
        IMAGE GLOW
========================================== */

.hero-image::before{

    content:"";

    position:absolute;

    width:420px;

    height:420px;

    border-radius:50%;

    background:radial-gradient(circle,
    rgba(212,175,55,.28),
    transparent 70%);

    filter:blur(40px);

    z-index:0;

}

/* Gold Blobs */

.gold-blob{

    position:absolute;

    border-radius:50%;

    background:radial-gradient(circle,
    rgba(212,175,55,.9),
    rgba(212,175,55,.2),
    transparent);

    filter:blur(6px);

    animation:blobFloat 6s ease-in-out infinite;

}

.blob-1{

    width:70px;
    height:70px;
    top:40px;
    left:-10px;

}

.blob-2{

    width:35px;
    height:35px;
    right:10px;
    bottom:80px;
    animation-delay:2s;

}

.blob-3{

    width:20px;
    height:20px;
    top:120px;
    right:50px;
    animation-delay:4s;

}

@keyframes blobFloat{

    0%{

        transform:translateY(0);

    }

    50%{

        transform:translateY(-15px);

    }

    100%{

        transform:translateY(0);

    }

}

/* ===========================
        COMMON SECTION
=========================== */

.section-heading{
    text-align:center;
    margin-bottom:60px;
}

.section-heading span{
    color:var(--gold);
    letter-spacing:4px;
    font-size:14px;
}

.section-heading h2{
    font-family:'Cormorant Garamond',serif;
    font-size:55px;
    margin-top:15px;
}

.hero-image{

    overflow:visible;

}

.leaf{

    filter:
    drop-shadow(0 0 12px rgba(212,175,55,.45))
    drop-shadow(0 0 28px rgba(212,175,55,.25));

    transition:.5s;

}

.hero-image:hover .leaf{

    transform:scale(1.05);

}
/* =====================================
        LUXURY PARTICLES
===================================== */

.particles{

    position:absolute;

    inset:0;

    pointer-events:none;

    z-index:1;

}

.particles span{

    position:absolute;

    width:8px;

    height:8px;

    border-radius:50%;

    background:rgba(212,175,55,.8);

    box-shadow:0 0 15px rgba(212,175,55,.8);

    animation:particleFloat 8s linear infinite;

}

.particles span:nth-child(1){

    top:15%;
    left:10%;

}

.particles span:nth-child(2){

    top:28%;
    right:12%;
    animation-delay:1s;

}

.particles span:nth-child(3){

    bottom:20%;
    left:18%;
    animation-delay:2s;

}

.particles span:nth-child(4){

    bottom:28%;
    right:15%;
    animation-delay:3s;

}

.particles span:nth-child(5){

    top:50%;
    left:48%;
    animation-delay:4s;

}

.particles span:nth-child(6){

    top:70%;
    right:35%;
    animation-delay:5s;

}

@keyframes particleFloat{

    0%{

        transform:translateY(0) scale(1);

        opacity:0;

    }

    20%{

        opacity:1;

    }

    50%{

        transform:translateY(-35px) scale(1.3);

    }

    100%{

        transform:translateY(-70px) scale(.6);

        opacity:0;

    }

}
/* ===========================
        ABOUT SECTION
=========================== */


.about-wrapper{

    display:grid;

    grid-template-columns:1fr 1fr;

    gap:60px;

    align-items:center;

}


.about-image{
    position: relative;
    overflow: hidden;
    border: 1px solid #d4af37;
    border-radius: 20px;
}


.about-image img{
    width:100%;
    height:100%;
    object-fit:cover;
    object-position:center;
    border-radius:20px;
}



.about-image::before{

    content:"";

    position:absolute;

    width:100%;

    height:100%;

    border:2px;

    top:25px;

    left:25px;

    border-radius:20px;

}


.about-content h3{

    font-family:'Cormorant Garamond',serif;

    font-size:45px;

    line-height:1.2;

    margin-bottom:20px;

}



.about-content p{

    color:var(--text);

    line-height:1.8;

}



.qualification-grid{

    display:grid;

    grid-template-columns:repeat(2,1fr);

    gap:20px;

    margin-top:35px;

}



.qualification-card{

    background:var(--dark-light);

    padding:25px;

    border-radius:15px;

    border:1px solid rgba(212,175,55,.15);

    transition:.4s;

}



.qualification-card i{

    font-size:35px;

    color:var(--gold);

}



.qualification-card h4{

    margin:15px 0 10px;

}



.qualification-card p{

    font-size:14px;

}



.qualification-card:hover{

    transform:translateY(-10px);

    border-color:var(--gold);

}



/* ===========================
        SKILLS
=========================== */


.skills{

    background:#100c0d;

}



.skills-grid{

    display:grid;

    grid-template-columns:repeat(5,1fr);

    gap:25px;

}



.skill-card{

    background:var(--dark-light);

    padding:35px 20px;

    text-align:center;

    border-radius:20px;

    border:1px solid rgba(255,255,255,.05);

    transition:.4s;

}



.skill-card i{

    font-size:45px;

    color:var(--gold);

    margin-bottom:20px;

}



.skill-card h3{

    font-size:16px;

    line-height:1.5;

}



.skill-card:hover{

    transform:translateY(-12px);

    border-color:var(--gold);

    background:#21191b;

}
/* ===========================
        SERVICES SECTION
=========================== */


.service-category{

    max-width:900px;

    margin:20px auto;

}



.service-btn{

    width:100%;

    padding:25px 30px;

    background:var(--dark-light);

    color:#fff;

    border:1px solid rgba(212,175,55,.2);

    border-radius:15px;

    display:flex;

    justify-content:space-between;

    align-items:center;

    font-size:20px;

    cursor:pointer;

    transition:.3s;

}



.service-btn i{

    color:var(--gold);

    font-size:25px;

}



.service-btn:hover{

    border-color:var(--gold);

}



.service-content{

    background:#0f0c0d;

    max-height:0;

    overflow:hidden;

    transition:.5s ease;

    border-radius:0 0 15px 15px;

}



.service-content ul{

    padding:25px;

    display:grid;

    grid-template-columns:repeat(2,1fr);

    gap:15px;

}



.service-content li{

    color:var(--text);

    position:relative;

    padding-left:20px;

}



.service-content li::before{

    content:"✦";

    color:var(--gold);

    position:absolute;

    left:0;

}



/* ===========================
        PROJECT SECTION
=========================== */


.projects{

    background:#100c0d;

}



.project-grid{

    display:grid;

    grid-template-columns:repeat(3,1fr);

    gap:30px;

}



.project-card{

    height:420px;

    border-radius:20px;

    overflow:hidden;

    position:relative;

}



.project-card img{

    height:100%;

    width:100%;

    object-fit:cover;

    transition:.6s;

}



.project-card::after{

    content:"";

    position:absolute;

    inset:0;

    background:linear-gradient(
        to top,
        rgba(0,0,0,.7),
        transparent
    );

}



.project-card:hover img{

    transform:scale(1.12);

}


/* ==========================================
            PREMIUM REVIEW SLIDER
========================================== */

.review-slider{

    width:100%;
    overflow:hidden;
    padding:20px 0 60px;

}

.review-slider:active{

    cursor:grabbing;

}

.review-track{

    display:flex;

}

.review-card{

    flex:0 0 calc((100% - 60px)/3);

    background:linear-gradient(180deg,#181213,#100c0d);

    border:1px solid rgba(212,175,55,.18);

    border-radius:22px;

    padding:35px 30px;

    display:flex;

    flex-direction:column;

    align-items:center;

    justify-content:center;

    text-align:center;

    transition:.45s;

    min-height:370px;
    flex-shrink:0;
    cursor:grab;

}

.review-card:hover{

    transform:translateY(-12px);

    border-color:var(--gold);

    box-shadow:
    0 18px 45px rgba(212,175,55,.15);

}

.review-card img{

    width:95px;

    height:95px;

    border-radius:50%;

    object-fit:cover;

    border:4px solid var(--gold);

    margin-bottom:18px;

}

.review-card h4{

    font-family:'Cormorant Garamond',serif;

    font-size:28px;

    color:var(--gold);

    margin-bottom:12px;

}

.review-card::before{

    content:"★★★★★";

    color:#FFD700;

    letter-spacing:4px;

    font-size:17px;

    margin-bottom:18px;

}

.review-card p{

    color:#d8d8d8;

    font-size:15px;

    line-height:1.9;

    max-width:280px;

}

/* Tablet */

@media(max-width:992px){

    .review-card{

        flex:0 0 calc((100% - 30px)/2);

    }

}

/* Mobile */

@media(max-width:768px){

    .review-card{

        flex:0 0 100%;

        min-height:340px;

    }

}
/* ===========================
        CONTACT SECTION
=========================== */


.contact-wrapper{

    display:grid;

    grid-template-columns:1fr 1fr;

    gap:60px;

    align-items:start;

}



.contact-info{

    display:flex;

    flex-direction:column;

    gap:20px;

}



.contact-box{

    display:flex;

    align-items:center;

    gap:20px;

    background:var(--dark-light);

    padding:25px;

    border-radius:15px;

    border:1px solid rgba(212,175,55,.15);

    transition:.4s;

}



.contact-box i{

    width:55px;

    height:55px;

    border-radius:50%;

    display:flex;

    justify-content:center;

    align-items:center;

    background:rgba(212,175,55,.1);

    color:var(--gold);

    font-size:25px;

}



.contact-box h3{

    margin-bottom:5px;

}



.contact-box p{

    color:var(--text);

}



.contact-box:hover{

    transform:translateX(10px);

    border-color:var(--gold);

}




/* WHATSAPP BUTTON */


.whatsapp-btn{

    display:flex;

    justify-content:center;

    align-items:center;

    gap:10px;

    padding:18px 30px;

    background:#25D366;

    color:white;

    border-radius:50px;

    margin-top:15px;

    transition:.3s;

}



.whatsapp-btn:hover{

    transform:translateY(-5px);

    box-shadow:0 10px 30px rgba(37,211,102,.3);

}





/* CONTACT FORM */


.contact-form{

    background:var(--dark-light);

    padding:40px;

    border-radius:25px;

    border:1px solid rgba(212,175,55,.15);

}



.contact-form input,
.contact-form textarea{


    width:100%;

    padding:17px;

    margin-bottom:20px;

    background:#0b0809;

    color:white;

    border:1px solid rgba(255,255,255,.1);

    border-radius:10px;

    outline:none;

    font-family:'Poppins',sans-serif;

}



.contact-form input:focus,
.contact-form textarea:focus{

    border-color:var(--gold);

}



.contact-form button{


    width:100%;

    padding:17px;

    border:none;

    background:var(--gold);

    color:#000;

    border-radius:50px;

    cursor:pointer;

    font-size:16px;

    transition:.3s;

}



.contact-form button:hover{

    transform:translateY(-5px);

}





/* ===========================
        FOOTER
=========================== */


footer{

    background:#070506;

    padding:70px 0 30px;

    text-align:center;

    border-top:1px solid rgba(212,175,55,.15);

}



.footer-logo{

    font-family:'Cormorant Garamond',serif;

    font-size:55px;

    letter-spacing:8px;

    color:var(--gold);

}



footer p{

    color:var(--text);

    margin:15px 0;

}



.footer-social{

    display:flex;

    justify-content:center;

    gap:20px;

    margin:30px 0;

}



.footer-social a{

    width:45px;

    height:45px;

    border-radius:50%;

    border:1px solid var(--gold);

    display:flex;

    justify-content:center;

    align-items:center;

    color:var(--gold);

    transition:.3s;

}



.footer-social a:hover{

    background:var(--gold);

    color:#000;

}



.copyright{

    font-size:14px;

}




/* ===========================
        FLOATING WHATSAPP
=========================== */


.floating-whatsapp{

    position:fixed;

    right:25px;

    bottom:25px;

    width:60px;

    height:60px;

    background:#25D366;

    color:#fff;

    border-radius:50%;

    display:flex;

    justify-content:center;

    align-items:center;

    font-size:30px;

    z-index:999;

    animation:pulse 2s infinite;

}



@keyframes pulse{


    0%{

        box-shadow:0 0 0 0 rgba(37,211,102,.5);

    }


    70%{

        box-shadow:0 0 0 20px rgba(37,211,102,0);

    }


    100%{

        box-shadow:0 0 0 0 rgba(37,211,102,0);

    }


}




/* ===========================
        BACK TO TOP
=========================== */


#topBtn{

    position:fixed;

    right:25px;

    bottom:100px;

    width:45px;

    height:45px;

    border-radius:50%;

    border:none;

    background:var(--gold);

    color:#000;

    cursor:pointer;

    display:none;

    justify-content:center;

    align-items:center;

}





/* ===========================
        RESPONSIVE
=========================== */


@media(max-width:1100px){


    .hero-wrapper,
    .about-wrapper,
    .contact-wrapper{

        grid-template-columns:1fr;

    }


    .hero-content{

        text-align:center;

    }


    .hero-content p{

        margin:auto;

    }


    .hero-buttons,
    .hero-social{

        justify-content:center;

    }



    .skills-grid{

        grid-template-columns:repeat(3,1fr);

    }



    .project-grid{

        grid-template-columns:repeat(2,1fr);

    }

}




@media(max-width:768px){


    .nav-links{

        position:absolute;

        top:90px;

        left:-100%;

        width:100%;

        background:#0b0809;

        flex-direction:column;

        text-align:center;

        padding:30px;

        transition:.4s;

    }


    .nav-links.active{

        left:0;

    }



    .menu-btn{

        display:block;

    }



    .hero-bg-text{

        font-size:90px;

    }



    .hero-content h2{

        font-size:45px;

    }



    .hero-image img{

        width:300px;

        height:400px;

    }



    .section-heading h2{

        font-size:40px;

    }



    .qualification-grid,
    .skills-grid,
    .project-grid,
    .service-content ul{

        grid-template-columns:1fr;

    }



    .contact-form{

        padding:25px;

    }



}
/* ==========================================
PROJECT GALLERY POPUP
========================================== */

.gallery-popup{
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,.92);
    display: none;
    justify-content: center;
    align-items: center;
    z-index: 99999;
}

.gallery-popup.active{
    display: flex;
}

.gallery-popup img{
    width: 90%;
    max-width: 700px;
    max-height: 85vh;
    object-fit: contain;
    border-radius: 18px;
    border: 2px solid rgba(212,175,55,.6);
    box-shadow: 0 0 40px rgba(212,175,55,.25);
}

.close-gallery{
    position: absolute;
    top: 30px;
    right: 40px;
    color: #fff;
    font-size: 45px;
    cursor: pointer;
    transition: .3s;
}

.close-gallery:hover{
    color: #d4af37;
    transform: rotate(90deg);
}

.prev-btn,
.next-btn{
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 55px;
    height: 55px;
    border: none;
    border-radius: 50%;
    background: rgba(212,175,55,.15);
    color: #fff;
    font-size: 28px;
    cursor: pointer;
    transition: .3s;
    backdrop-filter: blur(10px);
}

.prev-btn:hover,
.next-btn:hover{
    background: #d4af37;
    color: #111;
}

.prev-btn{
    left: 40px;
}

.next-btn{
    right: 40px;
}

/* Mobile */

@media(max-width:768px){

    .gallery-popup img{
        width:92%;
    }

    .prev-btn,
    .next-btn{
        width:45px;
        height:45px;
        font-size:22px;
    }

    .prev-btn{
        left:10px;
    }

    .next-btn{
        right:10px;
    }

    .close-gallery{
        right:20px;
        top:20px;
    }

}
.swiper-pagination{

    margin-top:35px;

}

.swiper-pagination-bullet{

    width:12px;

    height:12px;

    background:#666;

    opacity:1;

}

.swiper-pagination-bullet-active{

    background:var(--gold);

}
@media (max-width:768px){

    .hero{
        padding:120px 0 70px;
    }

    .hero-wrapper{
        display:flex;
        flex-direction:column;
        align-items:center;
        justify-content:center;
        gap:45px;
        text-align:center;
    }

    .hero-image{
        width:300px;
        height:300px;
        margin:0 auto;
        order:1;
    }

    .hero-image img{
        width:100%;
        height:100%;
        object-fit:cover;
        object-position:center top;
    }

    .circle-ring{
        inset:0;
        width:100%;
        height:100%;
    }

    .hero-content{
        width:100%;
        order:2;
        display:flex;
        flex-direction:column;
        align-items:center;
        text-align:center;
    }

    .hero-tag,
    .hero-small,
    .hero-title,
    .hero-description{
        text-align:center;
        margin:auto;
    }

    .hero-title{
        font-size:58px;
        letter-spacing:3px;
    }

    .hero-description{
        max-width:95%;
    }

    .hero-buttons{
        flex-direction:column;
        align-items:center;
        width:100%;
    }

    .hero-buttons .btn{
        width:90%;
        max-width:300px;
    }

    .hero-stats{
        grid-template-columns:repeat(2,1fr);
        width:100%;
        margin-top:20px;
    }

    .scroll-down{
        display:none;
    }
}

@media (max-width:500px){

    .hero-image{
        width:260px;
        height:260px;
    }

    .hero-title{
        font-size:48px;
    }

    .hero-small{
        font-size:28px;
    }

    .hero-description{
        font-size:15px;
    }

    .hero-stats{
        grid-template-columns:1fr;
    }

}
