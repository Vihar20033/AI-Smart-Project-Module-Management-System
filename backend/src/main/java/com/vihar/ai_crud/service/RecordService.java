package com.vihar.ai_crud.service;

import com.vihar.ai_crud.dto.RecordRequest;
import com.vihar.ai_crud.entity.Module;
import com.vihar.ai_crud.entity.Record;
import com.vihar.ai_crud.repository.ModuleRepository;
import com.vihar.ai_crud.repository.RecordRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RecordService {

    private final RecordRepository recordRepository;
    private final ModuleRepository moduleRepository;

    public RecordService(RecordRepository recordRepository,
                         ModuleRepository moduleRepository) {
        this.recordRepository = recordRepository;
        this.moduleRepository = moduleRepository;
    }

    // ✅ CREATE record for a module
    public Record createRecord(Long moduleId, RecordRequest request) {
        Module module = moduleRepository.findById(moduleId)
                .orElseThrow(() -> new RuntimeException("Module not found ❌"));

        Record record = Record.builder()
                .module(module)
                .dataJson(request.getDataJson())
                .build();

        return recordRepository.save(record);
    }

    // ✅ READ all records by module
    public List<Record> getRecordsByModule(Long moduleId) {
        return recordRepository.findByModuleId(moduleId);
    }

    // ✅ UPDATE record
    public Record updateRecord(Long recordId, RecordRequest request) {
        Record record = recordRepository.findById(recordId)
                .orElseThrow(() -> new RuntimeException("Record not found ❌"));

        record.setDataJson(request.getDataJson());
        return recordRepository.save(record);
    }

    // ✅ DELETE record
    public String deleteRecord(Long recordId) {
        recordRepository.deleteById(recordId);
        return "Record deleted ✅";
    }
}
