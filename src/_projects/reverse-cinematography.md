---
layout: page
title: Reverse Cinematography
description: Estimating portrait lighting from eye reflections
img: assets/img/reverse-cinematography/corneal-rays.png
importance: 3
category: research
pdf: reverse-cinematography/report.pdf
slides: reverse-cinematography/talk-slides.pdf
related_publications: false
lighting_examples:
  # Peaks come from the brightest covered HDR cell in the local archive at 7a8ee54.
  - id: in-the-mood-for-love
    title: In the Mood for Love
    credit: Janus Films
    source: https://www.janusfilms.com/films/1021
    observation: The portrait and fused maps peak to camera left. The eyes-only map peaks high and behind the subject.
    peaks:
      - { x: 33.203125, y: 44.53125, azimuth: "−60.5°", elevation: "+9.8°" }
      - { x: 96.484375, y: 16.40625, azimuth: "+167.3°", elevation: "+60.5°" }
      - { x: 34.765625, y: 30.46875, azimuth: "−54.8°", elevation: "+35.2°" }
  - id: apocalypse-now
    title: Apocalypse Now
    credit: FilmGrab
    source: https://film-grab.com/2012/11/10/apocalypse-now/
    observation: Adding the eye views to the portrait moves the peak lower and farther left. The eyes-only map peaks to camera right.
    peaks:
      - { x: 45.703125, y: 32.03125, azimuth: "−15.5°", elevation: "+32.3°" }
      - { x: 58.984375, y: 41.40625, azimuth: "+32.3°", elevation: "+15.5°" }
      - { x: 41.015625, y: 42.96875, azimuth: "−32.3°", elevation: "+12.7°" }
depth_examples:
  # Center views and coverage from project-results/eyenerf/film-sequence at 7a8ee54.
  - id: one-frame-800
    frames: One frame
    steps: "800"
    coverage: "22.9%"
    depth_alt: A small patch of estimated depth occupies the center-right of the image.
  - id: fifteen-frames-800
    frames: 15 frames
    steps: "800"
    coverage: "61.6%"
    depth_alt: The estimated depth covers a broader area, with gaps along the edges.
  - id: fifteen-frames-2400
    frames: 15 frames
    steps: "2,400"
    coverage: "68.6%"
    depth_alt: A broad yellow region on the right represents depth near the virtual camera.
_styles: |
  .reverse-cinematography-links .btn {
    padding: 0.45rem 0.85rem;
    border-radius: 999px;
    color: var(--global-text-color) !important;
    box-shadow: none;
    text-transform: none;
  }
  .reverse-cinematography-links .btn:focus-visible {
    outline: 2px solid var(--global-title-color);
    outline-offset: 2px;
  }
  .reverse-cinematography-story {
    max-width: 76ch;
  }
  .reverse-results-table {
    width: 100%;
    margin: 0 0 1.4rem;
    font-size: 0.91rem;
    font-variant-numeric: tabular-nums;
  }
  .reverse-results-table caption {
    caption-side: top;
    padding-top: 0;
    color: var(--global-text-color);
  }
  .reverse-results-table th,
  .reverse-results-table td {
    padding: 0.4rem 0.35rem;
    border-bottom: 1px solid var(--global-divider-color);
  }
  .reverse-results-table thead th {
    color: var(--global-title-color);
    vertical-align: bottom;
  }
  .reverse-results-table tbody th {
    font-weight: 400;
  }
  .reverse-results-table :is(th, td):not(:first-child) {
    text-align: right;
  }
  .reverse-story-figure {
    max-width: 38rem;
    margin: 1rem 0 1.4rem;
  }
  .reverse-lighting-picker:not([hidden]) {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 0.75rem;
    margin-bottom: 1rem;
  }
  .reverse-lighting-picker select {
    max-width: 100%;
    padding: 0.35rem 0.5rem;
    color: var(--global-text-color);
    background: var(--global-card-bg-color);
    border: 1px solid var(--project-link-border);
    border-radius: var(--radius-media);
    font: inherit;
  }
  .reverse-lighting-grid,
  .reverse-depth-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
    margin-bottom: 1rem;
  }
  .reverse-depth-figure {
    margin: 1.4rem 0;
  }
  .reverse-depth-figure figcaption {
    margin-top: 0.7rem;
  }
  .reverse-depth-pair {
    display: grid;
    gap: 0.45rem;
    margin: 0.4rem 0;
  }
  .reverse-depth-pair img {
    width: 100%;
    height: auto;
    border-radius: var(--radius-media);
    background: var(--global-card-bg-color);
  }
  .reverse-depth-scale {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.55rem;
    font-size: 0.86rem;
  }
  .reverse-depth-scale [aria-hidden] {
    width: 5.5rem;
    height: 0.45rem;
    border-radius: 999px;
    background: linear-gradient(90deg, #fee838, #c8b866, #948e77, #666970, #35456c, #00224e);
  }
  .reverse-lighting-map {
    margin: 0;
  }
  .reverse-lighting-image {
    position: relative;
    overflow: hidden;
    border-radius: var(--radius-media);
    background: var(--global-card-bg-color);
  }
  .reverse-lighting-image img {
    display: block;
    width: 100%;
    height: auto;
  }
  .reverse-lighting-peak {
    position: absolute;
    top: var(--peak-y);
    left: var(--peak-x);
    width: 0.75rem;
    height: 0.75rem;
    transform: translate(-50%, -50%);
    border: 2px solid white;
    border-radius: 50%;
    box-shadow: 0 0 0 1px #262624;
  }
  .reverse-lighting-map figcaption {
    margin-top: 0.5rem;
    font-size: 0.9rem;
  }
  .reverse-lighting-map figcaption strong,
  .reverse-lighting-map figcaption span {
    display: block;
  }
  .reverse-lighting-jump,
  .reverse-lighting-map a {
    text-decoration: underline;
    text-underline-offset: 0.15em;
  }
  @media (max-width: 575px) {
    .reverse-lighting-grid,
    .reverse-depth-grid {
      grid-template-columns: minmax(0, 1fr);
    }
    .reverse-depth-pair {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .reverse-lighting-map {
      display: grid;
      grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
      align-items: center;
      gap: 0.75rem;
    }
    .reverse-lighting-map figcaption {
      margin-top: 0;
    }
  }
---

<div class="row align-items-center mb-4">
  <div class="col-md-7">
    <p>
      A lamp just outside the frame can leave a trace in a close-up. Look at the eye and you might see a catchlight, the tiny reflection of the source.
      For <strong>Physics-Based Methods in Vision</strong>, I wanted to know how much that reflection could tell a model about where the light was.
      <a class="reverse-lighting-jump" href="#compare-lighting-estimates">Compare the film estimates.</a>
    </p>
    <div class="project-links reverse-cinematography-links d-flex flex-wrap mx-n1 mb-3">
      <a href="{{ page.pdf | prepend: '/assets/pdf/' | relative_url }}" class="btn btn-outline-secondary m-1">
        <i class="fa-solid fa-file-lines" aria-hidden="true"></i> Read report
      </a>
      <a href="{{ page.slides | prepend: '/assets/pdf/' | relative_url }}" class="btn btn-outline-secondary m-1">
        <i class="fa-solid fa-chalkboard" aria-hidden="true"></i> Talk slides
      </a>
    </div>
  </div>
  <div class="col-9 col-sm-7 col-md-4 mx-auto">
    {%
      include figure.liquid
      path=page.img
      sizes="(min-width: 768px) 320px, 75vw"
      class="img-fluid"
      alt="A ray from a camera meets the catchlight on a cornea and reflects back toward the light source."
    %}
  </div>
</div>

<div class="reverse-cinematography-story" markdown="1">

<h2 id="methodology">The eye as a curved mirror</h2>

The cornea is the curved surface in front of the iris. A camera looking into the eye sees a little of the room reflected off that surface. Each pixel samples a different direction, and which direction it samples depends on where the cornea sits and how it tilts. The first problem was to turn those pixels into a view of the surroundings.

I fit an ellipse to the visible rim of the iris and used it to estimate the pose of an ellipsoidal cornea. With the camera calibrated, I could trace a ray through each original eye pixel, find where it hit the cornea, and reflect it off the surface. I put the pixel’s color in the direction of that reflected ray. Repeating this for both eyes gave me two partial panoramas in the same coordinate system as the portrait. On the light stage, catchlights from a reserved set of lamps helped refine the corneal pose.

Working at the original resolution matters when the reflection is this small. I ran the same catchlight detector as I downsampled the eye crops from a 4K POLAR sequence. At a quarter of the original width, six of the 14 catchlights dropped below the detector’s threshold.

<!-- Detection counts from project-results/data/figure_inputs/sampling.json at 7a8ee54. -->
<div class="reverse-story-figure">
  {%
    include figure.liquid
    path="assets/img/reverse-cinematography/catchlight-resolution.png"
    sizes="(min-width: 640px) 608px, 95vw"
    class="img-fluid"
    alt="Catchlights found out of 14 at each eye crop width. 240 and 120 pixels each yielded 14, 60 pixels yielded 8, and 30 pixels yielded none."
    caption="One POLAR sequence, seven lamp positions, and two eyes. Filled dots count detections in the correct location."
  %}
</div>

The curved-mirror model helped with matching, too. A point in one eye predicts a curve to search along in the other. Across 288 pairs of reflections from the same lamp, that geometry lowered the median matching error from **2.20 to 0.70 pixels** at native resolution.

<h2 id="key-results">Testing against a known lamp</h2>

In a film frame, I can make a guess about the lighting by looking at the face. To measure whether the eyes improved that guess, I used FaceOLAT, a dataset of people photographed in a light stage with one lamp turned on at a time. The lamp locations were known. I held out whole people from training and used exactly the same test pictures for three inputs. One model saw the portrait, one saw the two reconstructed eye views, and one saw all three images. The portrait already contained the eyes, so the experiment tested what an explicit reconstruction added to the image the model had.

The portrait and the eye views carry different clues. A lamp can sit outside the part of the room reflected in the eyes and still cast a shadow under the nose or across the jaw. When the lamp is visible in the cornea, the position of its reflection gives a way to trace a direction back toward it.

With a near-frontal camera, combining the portrait and the eye views gave frozen DINOv3 the lowest median error and improved estimates for **19 of 21 people**. DeiT, trained end to end, scored best with the portrait alone.

<!-- Values from project-results/data/three-input-comparison.json at 7a8ee54. -->
<table class="reverse-results-table">
  <caption>Median lamp-direction error on near-frontal FaceOLAT portraits. Lower is better.</caption>
  <thead>
    <tr>
      <th scope="col">Model</th>
      <th scope="col">Portrait only</th>
      <th scope="col">Eyes only</th>
      <th scope="col">Portrait + eyes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Frozen DINOv3</th>
      <td>13.34°</td>
      <td>18.75°</td>
      <td><strong>9.48°</strong></td>
    </tr>
    <tr>
      <th scope="row">End-to-end DeiT</th>
      <td><strong>14.19°</strong></td>
      <td>24.24°</td>
      <td>15.06°</td>
    </tr>
  </tbody>
</table>

The frozen model’s gain shrank at cameras farther from the near-frontal view. The two larger offsets had uncertainty intervals that included zero.

<!-- Paired frozen-model gains from project-results/data/figure_inputs/camera-and-people.json at 7a8ee54. -->
<div class="reverse-story-figure">
  {%
    include figure.liquid
    path="assets/img/reverse-cinematography/camera-angle-gain.png"
    sizes="(min-width: 640px) 608px, 95vw"
    class="img-fluid"
    alt="Mean error reduction from adding eye views was 4.76° at camera offsets under 10°, 1.30° at 10° to under 30°, and −0.28° at 30° and up. The last two intervals include zero."
    caption="Offsets are relative to the near-frontal camera. Dots average each person’s median error reduction. Bars show 95% bootstrap intervals."
  %}
</div>

I took the same FaceOLAT models to a separate lighting rig, BecomingLit, and ran them without retraining on 20 photos of five people lit from two surveyed lamp positions. Averaged across people, the frozen model’s error rose from **18.31° to 22.11°** when I added the eyes. I’d treat the improvement as a result for the calibrated FaceOLAT setup on the evidence of those two tests.

## Predicting a roomful of light

A single direction says where the strongest light is coming from. To relight a face or an object, you also care about how broad the source is and what light arrives from every other direction. I used measured responses to the individual FaceOLAT lamps to render portraits under illumination taken from high dynamic range (HDR) panoramas. This let me compare the three inputs on the same 7,118 test renders, scoring all of them within the same region visible to the two corneas.

Adding the eye views moved the brightest point in the predicted maps closer to the reference direction in both architectures. For frozen DINOv3, the mean error in that direction went from **44.13° to 42.16°**. The version that aligned the two eye views slightly lowered average map error inside the visible region. The same version raised error when I used its maps to relight test surfaces.

<!-- Person-level scores from project-results/data/figure_inputs/matched-scores.json at 7a8ee54. -->
<div class="reverse-story-figure">
  {%
    include figure.liquid
    path="assets/img/reverse-cinematography/hdr-relighting-scores.png"
    sizes="(min-width: 640px) 608px, 95vw"
    class="img-fluid"
    alt="With aligned eye views, lighting-map error was lower for 13 of 21 people and relighting-probe error was lower for 2 of 21 people."
    caption="Frozen DINOv3 with portrait and aligned eyes compared with portrait alone. Both scores use the same held-out people."
  %}
</div>

A shiny surface picks up small, bright details in the map. A matte surface responds to light arriving from a much wider set of directions. The relighting tests measure what those different surfaces would pick up from the predicted map.

</div>

## Compare lighting estimates

Try switching between _In the Mood for Love_ and _Apocalypse Now_. Within each shot, the three estimates come from the same frame and use the same display exposure. Each map wraps around the subject, with the camera straight ahead in the center and the direction behind the subject at the seam. The ring marks the brightest predicted direction. Blank areas fall outside the corneas’ estimated view. The film lights were unmeasured, so the disagreement shows how differently the models can interpret the same image.

{% assign inputs = 'portrait,eyes,combined' | split: ',' %}
{% assign labels = 'Portrait only,Eyes only,Portrait + eyes' | split: ',' %}

<div id="reverse-lighting-example">
  <div class="reverse-lighting-picker" data-shot-control hidden>
    <label class="mb-0" for="reverse-lighting-shot">Film still</label>
    <select id="reverse-lighting-shot">
      {% for shot in page.lighting_examples %}
        <option value="{{ shot.id }}">{{ shot.title }}</option>
      {% endfor %}
    </select>
  </div>
  {% for shot in page.lighting_examples %}
    <section data-shot="{{ shot.id }}" aria-label="{{ shot.title }}">
      <div class="reverse-lighting-grid">
        {% for peak in shot.peaks %}
          {% assign input = inputs[forloop.index0] %}
          {% assign label = labels[forloop.index0] %}
          {% assign asset = '/assets/reverse-cinematography/lighting/' | append: shot.id | append: '-' | append: input | relative_url %}
          <figure class="reverse-lighting-map">
            <div class="reverse-lighting-image">
              <img src="{{ asset }}.png" width="128" height="64" loading="lazy" alt="Relative lighting map for {{ label | downcase }}.">
              <span class="reverse-lighting-peak" style="--peak-x: {{ peak.x }}%; --peak-y: {{ peak.y }}%;" aria-hidden="true"></span>
            </div>
            <figcaption>
              <strong>{{ label }}</strong>
              <span>{{ peak.azimuth }} azimuth, {{ peak.elevation }} elevation</span>
              <a href="{{ asset }}.json.gz" download aria-label="Download HDR data for {{ shot.title }}, {{ label | downcase }}">HDR data</a>
            </figcaption>
          </figure>
        {% endfor %}
      </div>
      <p>{{ shot.observation }} <a href="{{ shot.source }}">{{ shot.title }} stills at {{ shot.credit }}</a></p>
    </section>
  {% endfor %}
</div>

<div class="reverse-cinematography-story" markdown="1">

## From a frame to a shot

I also wanted to see how much of the scene I could recover. A person can move their head in a shot while the camera stays still, giving the corneas slightly different views of the room. EyeNeRF fits one scene to those changing reflections and can then render it from a new viewpoint. In my single-frame film tests, both eyes came from one exposure. In 13 of 18 fits, the center view showed zero depth pixels at the display threshold.

I tried giving the model more observations from a three-second close-up in _The Seashell and the Clergyman_. I compared the middle frame with 15 frames from that same shot. At 800 training steps, the area with displayed depth went from **22.9% with one frame to 61.6% with 15**. The images were still blurry. At the longer training budget, the sequence showed depth over even more of the image, and most of it clustered near the virtual camera. The shot had no measured depth to check where the surfaces really were.

<figure class="reverse-depth-figure">
  <div class="reverse-depth-grid">
    {% for run in page.depth_examples %}
      {% assign view = '/assets/reverse-cinematography/depth/' | append: run.id | relative_url %}
      <div>
        <div><strong>{{ run.frames }}</strong> · {{ run.steps }} steps</div>
        <div class="reverse-depth-pair">
          <img src="{{ view }}-rgb.png" width="320" height="240" loading="lazy" alt="EyeNeRF’s blurry center color render.">
          <img src="{{ view }}-depth.png" width="320" height="240" loading="lazy" alt="{{ run.depth_alt | escape }}">
        </div>
        <div><strong>{{ run.coverage }}</strong> displayed depth</div>
      </div>
    {% endfor %}
  </div>
  <div class="reverse-depth-scale" role="group" aria-label="Shared depth color scale">
    <span>Nearer</span><span aria-hidden="true"></span><span>Farther</span>
  </div>
  <figcaption class="caption">Each pair shows the center color render followed by estimated depth. Depth is displayed where model opacity reaches 0.5.</figcaption>
</figure>

When I look at the film results, I treat a predicted direction as a reading of the shot. If a model places the source far to one side, I can go back to the frame and look at how the light falls across the face and whether both eyes have a consistent reflection. The controlled experiments tell me when that little extra view earned its place in the estimate.

</div>

<script>
  (() => {
    const example = document.getElementById('reverse-lighting-example');
    const picker = example.querySelector('select');
    const shots = example.querySelectorAll('[data-shot]');

    function showSelectedShot() {
      for (const shot of shots) {
        shot.hidden = shot.dataset.shot !== picker.value;
      }
    }

    picker.addEventListener('change', showSelectedShot);
    showSelectedShot();
    example.querySelector('[data-shot-control]').hidden = false;
  })();
</script>
