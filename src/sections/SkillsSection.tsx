import { useState, type CSSProperties } from 'react';
import inventoryBgImg from '../../assets/inventory.png';
import { TechInventoryIcon } from '../components/TechInventoryIcon';
import { PORTFOLIO_CONTENT } from '../content';
import './SkillsSection.css';

interface SkillsSectionProps {
  isReady: boolean;
  renderedFrame: number;
  skyTiltProgress: number;
  reducedMotion: boolean;
}

interface InventoryItem {
  name: string;
  category: string;
}

const ENTER_START = 2.58;
const ENTER_END = 3.0;
const GRID_COLUMNS = 9;
const MAIN_ROWS = 5;
const MAIN_SLOT_COUNT = MAIN_ROWS * GRID_COLUMNS; // 5 rows x 9 columns (upper green grid)
const HOTBAR_SLOT_COUNT = GRID_COLUMNS; // 1 row x 9 columns (6th row / hotbar)

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function SkillsSection({
  isReady,
  renderedFrame,
  skyTiltProgress,
  reducedMotion,
}: SkillsSectionProps) {
  const [activeSlotIndex, setActiveSlotIndex] = useState<number | null>(null);

  let visibility = 0;
  let offsetY = 0;

  if (reducedMotion) {
    visibility = renderedFrame >= 2.5 && skyTiltProgress < 0.5 ? 1 : 0;
  } else if (renderedFrame >= ENTER_START) {
    const enterT = clamp01((renderedFrame - ENTER_START) / (ENTER_END - ENTER_START));
    const exitT = clamp01(skyTiltProgress / 0.45);
    visibility = enterT * (1 - exitT);
    offsetY = (1 - enterT) * 22 - exitT * 22;
  }

  const isInteractive = isReady && visibility > 0.15;
  const itemsRevealed = isReady && renderedFrame >= 2.74 && skyTiltProgress < 0.35;

  type IndexedInventoryItem = InventoryItem & { order: number };

  const mainSlots: Array<IndexedInventoryItem | null> = Array.from(
    { length: MAIN_SLOT_COUNT },
    () => null,
  );

  const hotbarSlots: Array<IndexedInventoryItem | null> = Array.from(
    { length: HOTBAR_SLOT_COUNT },
    () => null,
  );

  let runningOrder = 0;
  PORTFOLIO_CONTENT.skills.techGroups.forEach((group, rowIdx) => {
    group.items.forEach((name, colIdx) => {
      if (colIdx >= GRID_COLUMNS) return;

      if (rowIdx < MAIN_ROWS) {
        mainSlots[rowIdx * GRID_COLUMNS + colIdx] = {
          name,
          category: group.category,
          order: runningOrder,
        };
        runningOrder += 1;
      } else if (rowIdx === MAIN_ROWS) {
        hotbarSlots[colIdx] = {
          name,
          category: group.category,
          order: runningOrder,
        };
        runningOrder += 1;
      }
    });
  });

  const activeItem =
    activeSlotIndex === null
      ? null
      : activeSlotIndex < MAIN_SLOT_COUNT
        ? (mainSlots[activeSlotIndex] ?? null)
        : (hotbarSlots[activeSlotIndex - MAIN_SLOT_COUNT] ?? null);

  const renderSlot = (
    item: IndexedInventoryItem | null,
    slotIdx: number,
    emptyKey: string,
    extraClass = '',
  ) => {
    if (!item) {
      return (
        <div
          key={emptyKey}
          className={`inventory-slot inventory-slot--empty ${extraClass}`.trim()}
          aria-hidden="true"
        />
      );
    }

    const delayMs = reducedMotion ? 0 : item.order * 35;
    const isActive = activeSlotIndex === slotIdx;

    return (
      <button
        key={`${item.category}-${item.name}`}
        type="button"
        className={`inventory-slot inventory-slot--filled ${extraClass} ${isActive ? 'is-active' : ''}`.trim()}
        style={{ '--slot-delay': `${delayMs}ms` } as CSSProperties}
        aria-label={`${item.name} (${item.category})`}
        onMouseEnter={() => setActiveSlotIndex(slotIdx)}
        onFocus={() => setActiveSlotIndex(slotIdx)}
        onBlur={() => setActiveSlotIndex((prev) => (prev === slotIdx ? null : prev))}
        onClick={() => setActiveSlotIndex(slotIdx)}
      >
        <TechInventoryIcon name={item.name} />
        <span className="inventory-slot__label">{item.name}</span>
      </button>
    );
  };

  return (
    <section
      id="skills"
      className={`skills-section ${itemsRevealed ? 'skills-section--revealed' : ''}`}
      aria-label="Skills Inventory"
      aria-hidden={!isInteractive}
      style={{
        opacity: isReady ? visibility : 0,
        transform: `translate3d(0, ${offsetY}px, 0)`,
        pointerEvents: isInteractive ? 'auto' : 'none',
      }}
    >
      <div className="skills-section__scrim" aria-hidden="true" />

      <div
        className="skills-inventory"
        onMouseLeave={() => setActiveSlotIndex(null)}
      >
        <img
          src={inventoryBgImg}
          alt="Botanical Minecraft-style skills inventory"
          className="skills-inventory__frame"
          decoding="async"
        />

        {/* Upper 5x9 Inventory Blocks */}
        <div
          className="skills-inventory__grid skills-inventory__grid--main"
          role="grid"
          aria-label="Tech Stack Inventory"
        >
          {mainSlots.map((item, idx) => renderSlot(item, idx, `main-empty-${idx}`))}
        </div>

        {/* Lower 1x9 Hotbar Blocks (6th Row) */}
        <div
          className="skills-inventory__grid skills-inventory__grid--hotbar"
          role="grid"
          aria-label="Tools Inventory"
        >
          {hotbarSlots.map((item, idx) =>
            renderSlot(item, MAIN_SLOT_COUNT + idx, `hotbar-empty-${idx}`, 'inventory-slot--hotbar'),
          )}
        </div>

        {/* Floating slot inspection badge */}
        {activeItem && (
          <div className="inventory-tooltip" role="status" aria-live="polite">
            <span className="inventory-tooltip__category">{activeItem.category}</span>
            <span className="inventory-tooltip__name">{activeItem.name}</span>
          </div>
        )}
      </div>
    </section>
  );
}
