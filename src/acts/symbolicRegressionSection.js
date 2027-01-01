/**
 * Symbolic Regression Highlight (#section-symbolic-regression)
 * Placed directly beneath AI World Model.
 * First-person write-up matching the real README + one clean static light-canvas SVG diagram.
 */

const REPO_URL = 'https://github.com/Kartik13-op/symbolic-regression';

const NOTES = [
  {
    key: 'Python-generated data',
    val: 'No downloaded or hand-written dataset—simple Python randomization generates synthetic formulas and feeds them straight into training.',
  },
  {
    key: 'Stacked operations',
    val: 'Built to spot multi-step, nested math operations instead of stopping at simple single-term formulas.',
  },
  {
    key: 'Up to 4 variables',
    val: 'Accepts anywhere from 1 up to 4 input variables alongside the output values.',
  },
  {
    key: 'Handles noisy numbers',
    val: 'Can still make sense of slightly inaccurate readings from a simulation or physical measurement.',
  },
  {
    key: 'Fast · Google Colab',
    val: 'Small enough that I trained it on Google Colab and decode expressions right from the CLI.',
  },
];

const STATIC_DIAGRAM_SVG = `
  <svg
    class="symreg-svg"
    viewBox="0 0 520 390"
    role="img"
    aria-label="Static flow diagram: input and output pairs enter a PyTorch Transformer, emit prefix tokens, and decode to sin(x^2 + 1)"
  >
    <!-- Step 1: Input / output pairs -->
    <text x="260" y="22" class="symreg-svg__step" text-anchor="middle">INPUT / OUTPUT</text>
    <line x1="146" y1="34" x2="374" y2="34" class="symreg-svg__rule--strong" />
    <text x="196" y="56" class="symreg-svg__num" text-anchor="middle">0.0</text>
    <text x="260" y="56" class="symreg-svg__arrow-txt" text-anchor="middle">→</text>
    <text x="324" y="56" class="symreg-svg__out" text-anchor="middle">0.841</text>

    <text x="196" y="79" class="symreg-svg__num" text-anchor="middle">1.0</text>
    <text x="260" y="79" class="symreg-svg__arrow-txt" text-anchor="middle">→</text>
    <text x="324" y="79" class="symreg-svg__out" text-anchor="middle">0.909</text>

    <text x="196" y="102" class="symreg-svg__num" text-anchor="middle">1.5</text>
    <text x="260" y="102" class="symreg-svg__arrow-txt" text-anchor="middle">→</text>
    <text x="324" y="102" class="symreg-svg__out" text-anchor="middle">-0.108</text>
    <line x1="146" y1="114" x2="374" y2="114" class="symreg-svg__rule" />

    <!-- Connector -->
    <line x1="260" y1="114" x2="260" y2="156" class="symreg-svg__wire" />

    <!-- Step 2: Model block -->
    <rect x="134" y="156" width="252" height="52" class="symreg-svg__model-box" />
    <text x="260" y="187" class="symreg-svg__model-title" text-anchor="middle">PyTorch Transformer</text>

    <!-- Fan-out to prefix tokens -->
    <line x1="260" y1="208" x2="260" y2="232" class="symreg-svg__wire" />
    <text x="260" y="250" class="symreg-svg__step" text-anchor="middle">PREFIX TOKENS</text>

    <g class="symreg-svg__tokens">
      <rect x="74" y="264" width="54" height="34" class="symreg-svg__tok-box" />
      <text x="101" y="286" class="symreg-svg__tok-txt" text-anchor="middle">sin</text>

      <rect x="138" y="264" width="54" height="34" class="symreg-svg__tok-box" />
      <text x="165" y="286" class="symreg-svg__tok-txt" text-anchor="middle">+</text>

      <rect x="202" y="264" width="54" height="34" class="symreg-svg__tok-box" />
      <text x="229" y="286" class="symreg-svg__tok-txt" text-anchor="middle">^</text>

      <rect x="266" y="264" width="54" height="34" class="symreg-svg__tok-box" />
      <text x="293" y="286" class="symreg-svg__tok-txt" text-anchor="middle">x</text>

      <rect x="330" y="264" width="54" height="34" class="symreg-svg__tok-box" />
      <text x="357" y="286" class="symreg-svg__tok-txt" text-anchor="middle">2</text>

      <rect x="394" y="264" width="54" height="34" class="symreg-svg__tok-box" />
      <text x="421" y="286" class="symreg-svg__tok-txt" text-anchor="middle">1</text>
    </g>

    <!-- Connector to decoded formula -->
    <line x1="260" y1="298" x2="260" y2="332" class="symreg-svg__wire" />
    <line x1="150" y1="332" x2="370" y2="332" class="symreg-svg__rule--strong" />
    <text x="260" y="366" class="symreg-svg__decoded" text-anchor="middle">sin(x^2 + 1)</text>
  </svg>
`;

export function initSymbolicRegressionSection() {
  const sectionEl = document.getElementById('section-symbolic-regression');
  if (!sectionEl) {
    return {
      getSectionElement: () => null,
      setDeterministic: () => {},
      destroy: () => {},
    };
  }

  sectionEl.innerHTML = `
    <div class="symreg__inner">
      <div class="symreg__grid">
        <div class="symreg__story">
          <div class="symreg__heading-block">
            <span class="symreg__kicker">02 · PyTorch Transformer</span>
            <h2 class="symreg__title">Symbolic Regression</h2>
          </div>

          <p class="symreg__lead">
            I trained a PyTorch Transformer on Google Colab that takes raw input/output numbers and tries to guess the math expression behind them.
          </p>

          <p class="symreg__body">
            Instead of downloading a dataset or typing out equations by hand, I used simple Python randomization to generate synthetic formulas on the fly and feed them straight into training. Formulas get turned into prefix tokens, and the model decodes its guess in an interactive terminal—predictions can still come out invalid or fail on the inputs you pass in.
          </p>

          <p class="symreg__body">
            What excites me about this direction is turning raw observations back into readable math. Whether you are deriving a formula from a custom physics simulation, fitting slightly noisy readings from an experiment, or hunting for hidden relationships in future scientific discoveries, getting back an expression you can actually read and verify is much more useful than a black-box number.
          </p>

          <dl class="symreg__notes">
            ${NOTES.map(
              (n) => `
              <div class="symreg__note-row">
                <dt class="symreg__note-key">${n.key}</dt>
                <dd class="symreg__note-val">${n.val}</dd>
              </div>`
            ).join('')}
          </dl>

          <div class="symreg__actions">
            <a
              href="${REPO_URL}"
              target="_blank"
              rel="noopener noreferrer"
              class="gs-btn-primary symreg__cta gs-pressable"
            >
              <span>View on GitHub</span>
              <span class="gs-outbound-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div class="symreg__demo">
          <div class="symreg__canvas">${STATIC_DIAGRAM_SVG}</div>
          <p class="symreg__caption">
            Illustrative flow — predictions can occasionally be invalid or fail on the supplied inputs.
          </p>
        </div>
      </div>
    </div>
  `;

  return {
    getSectionElement: () => sectionEl,
    setDeterministic: () => {},
    destroy: () => {},
  };
}
