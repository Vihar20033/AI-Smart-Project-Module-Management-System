package com.vihar.ai_crud.controller;

import com.vihar.ai_crud.dto.RecordRequest;
import com.vihar.ai_crud.entity.Record;
import com.vihar.ai_crud.service.RecordService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/records")
public class RecordController {

    private final RecordService recordService;

    public RecordController(RecordService recordService) {
        this.recordService = recordService;
    }

    // ✅ CREATE record under module
    @PostMapping("/module/{moduleId}")
    public Record createRecord(@PathVariable Long moduleId,
                               @RequestBody RecordRequest request) {
        return recordService.createRecord(moduleId, request);
    }

    // ✅ READ all records under module
    @GetMapping("/module/{moduleId}")
    public List<Record> getRecords(@PathVariable Long moduleId) {
        return recordService.getRecordsByModule(moduleId);
    }

    // ✅ UPDATE record
    @PutMapping("/{recordId}")
    public Record updateRecord(@PathVariable Long recordId,
                               @RequestBody RecordRequest request) {
        return recordService.updateRecord(recordId, request);
    }

    // ✅ DELETE record
    @DeleteMapping("/{recordId}")
    public String deleteRecord(@PathVariable Long recordId) {
        return recordService.deleteRecord(recordId);
    }
}
