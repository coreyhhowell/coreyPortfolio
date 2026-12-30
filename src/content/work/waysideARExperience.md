---
title: Wayside.at AR Experience
summary: Creative technology for artist, Andrew Kastner
cover: ../../assets/images/waysidesImages/wayside_thumbnail.webp
role: UX Design, Jr Developer
date: 2025-6-30
tags: [User Experience, React, Mapbox]
# repo: 
featured: true
pdf: public/caseStudies/Wayside Long Form Case Study.pdf
draft: false
---

## Situation
Artist and stroke survivor Andrew Kastner developed an immersive AR app during his residency at Down to Earth. The app transforms park information into post-linguistic interactive AR experiences, connecting visitors with the park's history through sensory interactions.
                
The experience needed to feel ambient and integrated with the natural environment, allowing visitors to discover hidden layers of the landscape rather than feeling like they're "using an app.

![Group of young people engaged in outdoor learning session, showing the natural environment context for the AR experience](../../assets/images/waysidesImages/Comp%201.gif)

## Task
I designed the app's experiential framework while creating 20+ detailed 3D models. I also contributed to the technical pipeline, collaborating on point cloud conversion and Three.js development for seamless geometry morphing.

![Hand-drawn sketches and notes in blue ink showing AR design concepts, accessibility considerations, and 3D modeling tasks" class="project-image](../../assets/images/waysidesImages/waysidesNotebook.webp)



## Action
Comprehensive design and development process:

![Series of hand-drawn mobile app wireframes showing different screen layouts and navigation patterns for the AR experience" class="project-image](../../assets/images/waysidesImages/waysidesWireframes.webp)

### Design Approach
- Observed park behaviors and conducted collaborative sessions to refine the user journey. 
- Created wireframes prioritizing minimal UI elements that appeared only when needed.
### Technical Implementation
- Built using Unity with ARKit/ARCore for cross-platform compatibility. 
- Developed custom 3D models and location-based triggers.
- Created a content management system for easy updates. 



### User Experience Design
- Conducted testing with park visitors to validate the proximity-based model
- Implemented iconographic pointers for better user guidance and retention

## Result
User testing showed visitors successfully following the ideogram-based map and engaging with each experience. The solution delivered high user retention and cross-platform AR compatibility.

![Two smartphones displaying AR application interface with map overlay, pop-up window showing environmental context and location-based guidance" class="project-image](../../assets/images/waysidesImages/waysidesAppHighlight.webp)

### Key Outcomes
- **User Engagement:** Visitors actually stayed with the app to the end of the experience! Google Analytics and Hotjar were used to measure and record feedback.
-  **Technical Achievement:** We actually shipped a cross-platform web app! We even integrated some "nice to have" features such as the GPS-fencing and more accurate geo-markers. 
- **Scalability:** Built an adaptable framework in React to epxand for further exhibitions at new locations with minimal updating of the actual code. I wanted to give Kastner the tools for autonomy as an artist without having to rely on my assistance (though I'm happy to continue collaborating with my friend Andrew I met in grad school). 

- I supported the head developer by writing a quick Three.JS sketch to explore the idea of morphing between point clouds, which he was able to refine into the system used by visitors. See the ugly, rapid code here on my [GitHub](https://github.com/coreyhhowell/Point-Cloud-Morphing-Idea)
<iframe height="300" style="width: 100%;" scrolling="no" title="Plant Point Cloud Morphing Idea Three.JS" src="https://codepen.io/halfapimpcreamcorn/embed/preview/ByNKdQQ?default-tab=result&theme-id=dark" frameborder="no" loading="lazy" allowtransparency="true">
  See the Pen <a href="https://codepen.io/halfapimpcreamcorn/pen/ByNKdQQ">
  Plant Point Cloud Morphing Idea Three.JS</a> by Corey Howell (<a href="https://codepen.io/halfapimpcreamcorn">@halfapimpcreamcorn</a>)
  on <a href="https://codepen.io">CodePen</a>.
</iframe>


## Key Takeaways 
 This project reinforced the importance of context in AR design. The most successful AR experiences enhance rather than replace real-world interactions. It also gave me some experience in dealing with natural ambient conditions when it comes to visibility.

 ## Technologies/Tools
 Unity, ARKit, Three.JS, 3D Modeling in Blender, location-based services, CloudCompare point cloud processor, Gaussian Splatting, Figma for rapid ideation and feedback
 
 ## Team & Collaboration
Worked with a multidisciplinary team to create a comprehensive AR experience balancing technical innovation with accessible experience design.
