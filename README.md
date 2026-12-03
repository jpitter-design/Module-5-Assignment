# Module 5 Assignment

What each test level verifies
Unit Test (The unit test format uses a single test to verify the functionality of individual functions. This ensures that internal logic and edge cases are correctly handled)
Integration Tests ( The integration tests in the items.api.test verify that multiple parts of an application work together. This includes validating HTTP routes and using a supertest to confirm that Express routing and data lookup within formatItem function correctly.)

Why is coverage not confidence?
Coverage does not equate to confidence because a test may run the code without producing the expected result. To truly verify functionality, tests need to assess the correctness of output. This is only achievable if every possible execution path is thoroughly tested; otherwise, the tests may fail even when code coverage looks good.
