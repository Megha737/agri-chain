import hashlib
import json
import time

class BlockchainEngine:
    @staticmethod
    def calculate_hash(index: int, previous_hash: str, timestamp: float, event_type: str, data: dict) -> str:
        # Create a deterministic SHA-256 hash from record attributes
        block_string = f"{index}{previous_hash}{timestamp}{event_type}{json.dumps(data, sort_keys=True)}"
        return hashlib.sha256(block_string.encode('utf-8')).hexdigest()

    @classmethod
    def create_next_block(cls, event_type: str, data: dict, LedgerBlockModel):
        last_block = LedgerBlockModel.objects.order_by('-index').first()
        
        if not last_block:
            # Genesis Block (Block #0)
            index = 0
            previous_hash = "0" * 64
        else:
            index = last_block.index + 1
            previous_hash = last_block.current_hash

        timestamp = time.time()
        current_hash = cls.calculate_hash(index, previous_hash, timestamp, event_type, data)

        block = LedgerBlockModel.objects.create(
            index=index,
            previous_hash=previous_hash,
            current_hash=current_hash,
            timestamp=timestamp,
            event_type=event_type,
            payload=data
        )
        return block